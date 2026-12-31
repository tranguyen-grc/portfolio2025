import { bendPath, parsePath } from './bendPath';

const SVG = 'http://www.w3.org/2000/svg';

// Positions and distances are in the drawing's own units: it is 1000 wide.
const FACE_X = 500;
// Where the head tilts, and the height below which the body stays put
const NECK_Y = 666;
const SHOULDER_Y = 916;
const BASE_Y = 1020;
const NECK_LENGTH = 516;

// Seconds for one breath: in, out, and the rest before the next
const INHALE = 1.6;
const EXHALE = 2.1;
const REST = 0.4;
// Seconds between blinks, and how often one is followed straight away by another
const BLINK_MIN = 1.5;
const BLINK_MAX = 3.8;
const DOUBLE_BLINK = 0.2;
// Eyes return to the visitor once the cursor has rested this long, in milliseconds
const REST_MS = 3500;
const TAP_LOOK_MS = 1800;

const make = (tag, attributes = {}) => {
  const element = document.createElementNS(SVG, tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
};
const move = (element, transform) => element.setAttribute('transform', transform);
const ease = (value) => value * value * (3 - 2 * value);
const scaleFrom = (x, y, scaleX, scaleY) =>
  `translate(${x} ${y}) scale(${scaleX} ${scaleY}) translate(${-x} ${-y})`;
// Moves by (x, y) at the top of the neck, fading to nothing at the shoulders
const bendFromShoulders = (x, y) => {
  const lean = x / NECK_LENGTH;
  const squash = y / NECK_LENGTH;
  return `matrix(1 0 ${-lean} ${1 - squash} ${SHOULDER_Y * lean} ${SHOULDER_Y * squash})`;
};

function getBreath(time) {
  const t = time % (INHALE + EXHALE + REST);
  if (t < INHALE) return ease(t / INHALE);
  if (t < INHALE + EXHALE) return 1 - ease((t - INHALE) / EXHALE);
  return 0;
}

function getBlink(t) {
  if (t < 0) return 0;
  if (t < 0.07) return ease(t / 0.07);
  if (t < 0.11) return 1;
  return ease(Math.max(0, 1 - (t - 0.11) / 0.14));
}
const BLINK_LENGTH = 0.26;

// Sorts the drawing into groups that move separately. Parts are found by their layer names.
function buildRig(svg) {
  const parts = Object.fromEntries([...svg.querySelectorAll('[id]')].map((el) => [el.id, el]));
  const siblings = [...parts.Face.parentNode.children];
  const faceParts = siblings.slice(
    siblings.indexOf(parts.Face) + 1,
    siblings.indexOf(parts['hair_1-2']),
  );

  const figure = make('g');
  parts.Layer_35.firstElementChild.replaceWith(figure);
  // Clipped to the drawing's round frame, which stays still while the group inside moves
  const addFramed = (...items) => {
    const group = make('g');
    group.append(...items);
    const frame = make('g', { 'clip-path': 'url(#clippath)' });
    frame.append(group);
    figure.append(frame);
    return group;
  };

  const body = addFramed(parts['shirt-2']);
  // Dark hair behind the jaw, which shows when the head turns away from the hair beside it
  const jawShade = parts.Face.cloneNode();
  jawShade.removeAttribute('id');
  jawShade.style.fill = '#050306';
  move(jawShade, scaleFrom(FACE_X, 364, 1.09, 0.97));
  const backHair = addFramed(jawShade);
  const neck = addFramed(parts['neck-2']);

  const head = make('g');
  figure.append(head);
  const face = make('g');
  face.append(parts.Face);

  // A clip closes each eye from the top, so the iris gets covered instead of squashed
  const eyes = [
    {
      white: parts.L_cornea,
      iris: parts['L_iris-2'],
      lashes: parts['l_upper_lash-2'],
      lowerLid: 338,
    },
    { white: parts.R_cornea, iris: parts.R_iris, lashes: parts.R_upper_lash, lowerLid: 341 },
  ].map((eye, index) => {
    const id = `portrait-eye-${index}`;
    const clip = make('clipPath', { id });
    const opening = make('path', { d: eye.white.getAttribute('d') });
    clip.append(opening);
    svg.querySelector('defs').append(clip);
    const group = make('g', { 'clip-path': `url(#${id})`, 'data-eye': '' });
    group.append(eye.white.cloneNode(), eye.iris);
    return { ...eye, group, opening, glint: eye.iris.lastElementChild };
  });

  // The rest of the face, in the order it's layered in the drawing
  const features = make('g');
  faceParts.forEach((el) => {
    const eye = eyes.find(({ white, iris }) => el === white || el === iris);
    if (!eye) features.append(el);
    else if (el === eye.white) features.append(eye.group);
  });
  head.append(face, features);

  const sideHair = addFramed(...[1, 2, 3, 4, 5, 6, 7, 10].map((n) => parts[`hair_${n}-2`]));
  const frontHair = make('g');
  frontHair.append(parts['hair_8-2'], parts['hair_9-2'], parts.hair_Highlight);
  figure.append(frontHair);

  const mouth = parts['mouth-2'];
  return {
    figure,
    body,
    backHair,
    neck,
    head,
    face,
    features,
    eyes,
    nose: parts.Nose,
    brows: [parts.r_brow, parts['r_brow-2']],
    sideHair,
    frontHair,
    strands: [parts['hair_4-2'], parts['hair_5-2']],
    lips: [...mouth.querySelectorAll('path')].map((el) => {
      const d = el.getAttribute('d');
      return { el, d, segments: parsePath(d) };
    }),
    mouthCorners: [...mouth.querySelectorAll('ellipse')].map((el) => {
      const group = make('g');
      el.replaceWith(group);
      group.append(el);
      return { group, side: Number(el.getAttribute('cx')) < FACE_X ? -1 : 1 };
    }),
  };
}

const createSpring = (stiffness, damping) => ({
  value: 0,
  speed: 0,
  target: 0,
  stiffness,
  damping,
});

// Brings the portrait to life: it looks at the cursor inside `area`, blinks, breathes, and smiles
// when hovered. While paused it is exactly the original drawing. Returns `setPlaying` and `stop`.
export default function animatePortrait(svg, area) {
  const rig = buildRig(svg);
  const springs = {
    eyeX: createSpring(260, 26),
    eyeY: createSpring(260, 26),
    headX: createSpring(38, 10),
    headY: createSpring(38, 10),
    // Trails behind the head and settles after it
    hairX: createSpring(30, 6.5),
    hairY: createSpring(30, 7.5),
    smile: createSpring(60, 14),
    // 0 while paused, 1 while playing
    life: createSpring(26, 10),
  };
  const all = Object.values(springs);

  let isPlaying = false;
  let isVisible = true;
  let frame = 0;
  let lastFrame = 0;
  let time = 0;
  let cursor = null;
  let cursorUntil = 0;
  let isHovered = false;
  let blink = -1;
  let nextBlink = 0;
  let wasDouble = false;
  let shownSmile = 0;

  const drawSmile = (amount) => {
    if (amount === shownSmile) return;
    shownSmile = amount;
    // Corners go out and up, and the middle dips a little
    const bend = (x, y) => {
      const u = (x - FACE_X) / 62;
      return [x + u * 5 * amount, y - (u * u * 8.1 - 2.4) * amount];
    };
    rig.lips.forEach(({ el, d, segments }) => {
      el.setAttribute('d', amount === 0 ? d : bendPath(segments, bend));
    });
    rig.mouthCorners.forEach(({ group, side }) => {
      move(group, `translate(${side * 5 * amount} ${-5.7 * amount})`);
    });
  };

  const draw = () => {
    const [eyeX, eyeY, headX, headY, hairX, hairY, smile, life] = all.map(({ value }) => value);
    const breath = getBreath(time) * life;
    // The head lifts a moment after the chest
    const headLift = getBreath(Math.max(0, time - 0.18)) * life;
    const sway = Math.sin(time * 0.6) * 0.35 * life;
    const tilt = headX * 1.3 + sway;
    const hairTilt = hairX * 1.3 + sway;

    move(rig.figure, scaleFrom(FACE_X, BASE_Y, 1, 1 + 0.009 * breath));
    move(rig.body, scaleFrom(FACE_X, BASE_Y, 1 + 0.014 * breath, 1 + 0.007 * breath));

    move(rig.head, `translate(0 ${-1.6 * headLift}) rotate(${tilt} ${FACE_X} ${NECK_Y})`);
    move(rig.face, `translate(${headX * 5.9} ${headY * 4.4})`);
    // Closer things move further, which makes the head seem to turn
    const turn = scaleFrom(FACE_X, 386, 1 - Math.abs(headX) * 0.025, 1 - Math.abs(headY) * 0.015);
    move(rig.features, `translate(${headX * 13.3} ${headY * 8.8}) ${turn}`);
    move(rig.nose, `translate(${headX * 5.2} ${headY * 3.7})`);
    const browLift = Math.max(0, -eyeY) * 3 + smile * 1.8;
    rig.brows.forEach((brow) => move(brow, `translate(0 ${-browLift})`));

    move(
      rig.frontHair,
      `translate(0 ${-1.6 * headLift}) rotate(${hairTilt} ${FACE_X} ${NECK_Y}) translate(${hairX * 4.4} ${hairY * 3})`,
    );
    const hairBend = bendFromShoulders(hairX * 4.4 + hairTilt * 4.6, hairY * 3);
    move(rig.sideHair, hairBend);
    move(rig.backHair, hairBend);
    move(rig.neck, bendFromShoulders(headX * 4.4, headY * 2.2));
    const drag = hairX - headX;
    move(rig.strands[0], `rotate(${Math.sin(time * 1.1) * 2.2 * life - drag * 8} 259 364)`);
    move(rig.strands[1], `rotate(${Math.sin(time * 1.1 - 0.7) * 3 * life - drag * 10} 239 519)`);

    // Lids also lower a little when looking down or smiling
    const relaxed = Math.max(0, eyeY) * 0.16 + Math.max(0, smile) * 0.1;
    const closed = getBlink(blink);
    const lid = closed + (1 - closed) * relaxed;
    rig.eyes.forEach(({ iris, glint, opening, lashes, lowerLid }) => {
      const x = eyeX * 11;
      const y = eyeY * 5;
      move(iris, `translate(${x} ${y})`);
      move(glint, `translate(${x * -0.15} ${y * -0.15})`);
      move(opening, scaleFrom(0, lowerLid, 1, Math.max(0.001, 1 - lid)));
      // Past halfway the lashes flip over and point down
      move(lashes, scaleFrom(0, lowerLid - 3, 1, 1 - lid * 1.35));
    });
    drawSmile(smile);
  };

  const updateBlink = (dt) => {
    if (blink < 0) {
      if (isPlaying && time > nextBlink) blink = 0;
      return;
    }
    blink += dt;
    if (blink < BLINK_LENGTH) return;
    blink = -1;
    const isDouble = !wasDouble && Math.random() < DOUBLE_BLINK;
    wasDouble = isDouble;
    nextBlink = time + (isDouble ? 0.12 : BLINK_MIN + Math.random() * (BLINK_MAX - BLINK_MIN));
  };

  const tick = (now) => {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    time += dt;

    let lookX = 0;
    let lookY = 0;
    if (isPlaying && cursor && now < cursorUntil) {
      const rect = svg.getBoundingClientRect();
      const reach = rect.width * 0.55;
      lookX = Math.tanh((cursor.x - (rect.left + rect.width * 0.5)) / reach);
      lookY = Math.tanh((cursor.y - (rect.top + rect.height * 0.32)) / reach);
    }
    springs.eyeX.target = springs.headX.target = springs.hairX.target = lookX;
    springs.eyeY.target = springs.headY.target = springs.hairY.target = lookY;
    springs.smile.target = isPlaying && isHovered ? 1 : 0;
    springs.life.target = isPlaying ? 1 : 0;
    // Small steps keep the springs steady when frames are slow
    for (let step = 0; step < 4; step += 1) {
      all.forEach((spring) => {
        const pull = (spring.target - spring.value) * spring.stiffness;
        spring.speed += ((pull - spring.speed * spring.damping) * dt) / 4;
        spring.value += (spring.speed * dt) / 4;
      });
    }
    updateBlink(dt);

    const isDone =
      !isPlaying &&
      blink < 0 &&
      all.every(({ value, speed }) => Math.abs(value) < 0.002 && Math.abs(speed) < 0.01);
    if (isDone) {
      all.forEach((spring) => {
        spring.value = 0;
        spring.speed = 0;
      });
    }
    draw();
    frame = isDone || !isVisible ? 0 : requestAnimationFrame(tick);
  };

  const wake = () => {
    if (frame || !isVisible) return;
    lastFrame = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const listeners = new AbortController();
  const listen = (type, handler) => {
    area.addEventListener(type, handler, { signal: listeners.signal });
  };
  listen('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    cursor = { x: event.clientX, y: event.clientY };
    cursorUntil = performance.now() + REST_MS;
    const rect = svg.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.35;
    isHovered = Math.hypot(x, y) < 0.3;
  });
  listen('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    cursor = null;
    isHovered = false;
  });
  // Touch screens have no cursor, so it glances toward taps
  listen('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    cursor = { x: event.clientX, y: event.clientY };
    cursorUntil = performance.now() + TAP_LOOK_MS;
  });

  // Rests while scrolled out of view
  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isPlaying) wake();
  });
  observer.observe(svg);

  return {
    setPlaying(value) {
      isPlaying = value;
      if (value) nextBlink = time + 1;
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      listeners.abort();
      observer.disconnect();
    },
  };
}
