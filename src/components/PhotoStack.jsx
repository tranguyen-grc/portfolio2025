import { useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { getImage } from '../assets/images';

// Back to front. `pile` is where each photo rests in the stack, `spread` where it lands when the
// stack opens, and `lift` the spread photo under the cursor. Offsets are relative to the photo's
// own size, so they scale with the page.
const PHOTOS = [
  {
    image: 'TraPhoto2',
    alt: 'Tra holding a small character figure in a shop',
    pile: { x: '7%', y: '-3%', rotate: 8, scale: 1 },
    spread: { x: '31.5%', y: '-31%', rotate: 3, scale: 0.5 },
    lift: { x: '29.8%', y: '-30.5%', rotate: 0, scale: 0.57 },
    delay: 0.08,
  },
  {
    image: 'TraPhoto3',
    alt: 'Tra in an orange hooded costume, making an OK sign',
    pile: { x: '-7%', y: '1%', rotate: -7, scale: 1 },
    spread: { x: '31.5%', y: '26.7%', rotate: -2.5, scale: 0.5 },
    lift: { x: '29.8%', y: '25.2%', rotate: 0, scale: 0.57 },
    delay: 0.04,
  },
  {
    image: 'TraNguyenHeadshot',
    alt: 'Tra Nguyen',
    pile: { x: '0%', y: '2%', rotate: 2, scale: 1 },
    spread: { x: '-27.4%', y: '-10.7%', rotate: -2, scale: 0.62 },
    lift: { x: '-26.2%', y: '-12.1%', rotate: 0, scale: 0.68 },
    delay: 0,
  },
];

// Opening overshoots a little; closing is slower and settles without a bounce.
const SCATTER = { type: 'spring', stiffness: 247, damping: 18 };
const GATHER = { type: 'spring', stiffness: 144, damping: 20.5 };
const FOCUS = { type: 'spring', stiffness: 260, damping: 28 };

// Photos only lift once the pile has mostly opened, so they don't react while flying past.
const LIFT_AFTER_MS = 450;

// Pile of portrait photos that scatters on hover and gathers when the cursor leaves.
// While it is open, the photo under the cursor lifts and straightens. On touch screens and with the keyboard, each press toggles it.
export default function PhotoStack() {
  const [open, setOpen] = useState(false);
  // Null until a photo first lifts, then its image name, or '' between photos.
  const [lifted, setLifted] = useState(null);
  const openedAt = useRef(0);
  const pressedWith = useRef(null);
  const reduceMotion = useReducedMotion();

  const handleHover = (event, value) => {
    if (event.pointerType !== 'mouse') return;
    openedAt.current = event.timeStamp;
    setLifted(null);
    setOpen(value);
  };

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse' || !open) return;
    if (event.timeStamp - openedAt.current < LIFT_AFTER_MS) return;
    // The button covers the photos, so look underneath it for the topmost one.
    const photo = document
      .elementsFromPoint(event.clientX, event.clientY)
      .map((element) => element.closest('[data-photo]'))
      .find(Boolean);
    const next = photo?.dataset.photo ?? '';
    setLifted((current) => (current === null && !next ? null : next));
  };

  const getTransition = (delay) => {
    if (reduceMotion) return { duration: 0 };
    if (!open) return GATHER;
    return lifted === null ? { ...SCATTER, delay } : FOCUS;
  };

  const handleClick = (event) => {
    // Hover already controls the pile for a mouse. Keyboard clicks have a detail of 0.
    if (event.detail !== 0 && pressedWith.current === 'mouse') return;
    setLifted(null);
    setOpen((current) => !current);
  };

  return (
    <div
      className="relative isolate aspect-[4/5] w-full"
      onPointerEnter={(event) => handleHover(event, true)}
      onPointerMove={handleMove}
      onPointerLeave={(event) => handleHover(event, false)}
    >
      {PHOTOS.map(({ image, alt, pile, spread, lift, delay }) => (
        <Motion.div
          key={image}
          data-photo={image}
          className="absolute inset-[8%] overflow-hidden rounded-[1.5rem] shadow-[0_10px_30px_rgb(35_35_35/0.18)]"
          style={{ zIndex: lifted === image ? 1 : 0 }}
          initial={false}
          animate={!open ? pile : lifted === image ? lift : spread}
          transition={getTransition(delay)}
        >
          <img
            {...getImage(image)}
            sizes="(min-width: 768px) 340px, 80vw"
            alt={alt}
            className="h-full w-full object-cover"
            decoding="async"
          />
        </Motion.div>
      ))}
      <button
        type="button"
        aria-label="Spread out photos"
        aria-pressed={open}
        className="absolute inset-0 z-10 cursor-default touch-manipulation rounded-[1.5rem] [-webkit-tap-highlight-color:transparent]"
        onPointerDown={(event) => {
          pressedWith.current = event.pointerType;
        }}
        onClick={handleClick}
      />
    </div>
  );
}
