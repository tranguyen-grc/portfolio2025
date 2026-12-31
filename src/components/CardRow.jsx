import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X, ZoomIn } from 'lucide-react';
import { getImage, getImageColor } from '../assets/images';
import useMediaQuery from './sandbox/useMediaQuery';
import ZoomView from './ZoomView';
import { playSound } from '../sound';

const SKEW = 24;
// How far the skew drops a card's right edge, as a share of its width
const SKEW_DROP = Math.tan((SKEW * Math.PI) / 180);
// Milliseconds for cards to cover most of the way to where they're going
const GLIDE_MS = 95;
// Pointer travel, in pixels, that makes a tap a swipe, and that moves the row by one piece
const TAP_SLOP = 8;
const SWIPE_STEP = 22;
// From this width there's room for the title beside the piece, instead of below the row
const LABEL_MIN_WIDTH = 1200;
const LABEL_SPACE = 210;
const LABEL_GAP = 16;
// Height of the slider that touch screens get under the row
const SLIDER_SPACE = 44;
// Closest that neighboring cards get, in pixels
const MIN_GAP = 3;

// Sizes for the current space: cards, the gap between them, the steepness of the row, and the
// room opened on each side of the piece that stands out
function measure(stage, count, isTouch) {
  const width = stage.clientWidth;
  const height = stage.clientHeight - (isTouch ? SLIDER_SPACE : 0);
  const isPhone = width < 700;
  const hasLabel = width >= LABEL_MIN_WIDTH;
  const rowWidth = hasLabel ? width - 2 * LABEL_SPACE : width * 0.92;
  const cardWidth = isPhone
    ? Math.min(width * 0.46, height * 0.3)
    : Math.min(290, width * 0.3, height * 0.3);
  const cardHeight = cardWidth * 0.75;
  const room = cardWidth * (isPhone ? 0.32 : 0.62);
  const gaps = Math.max(1, count - 1);
  // What's left for the row to climb, after its cards and the text around it
  const textSpace = isPhone ? 150 : hasLabel ? 130 : 185;
  const climb = height - textSpace - cardHeight - cardWidth * SKEW_DROP;
  // Phones are tall, so the row climbs as steeply as fits
  const slope = isPhone ? Math.min(1.8, climb / (2 * room + gaps * MIN_GAP)) : 0.36;
  const fitWidth = (rowWidth - cardWidth - 2 * room) / gaps;
  const fitHeight = (climb / slope - 2 * room) / gaps;
  const gap = Math.max(MIN_GAP, Math.min(fitWidth, fitHeight, 60));
  // A little above the middle, to leave room for text underneath
  const centerY = height / 2 - 18;
  return {
    width,
    height,
    fullHeight: stage.clientHeight,
    centerY,
    slope,
    cardWidth,
    cardHeight,
    room,
    gap,
  };
}

// Where a card belongs. `x` and `y` are its center.
function getTarget(index, { count, focus, open, ratio }, box) {
  if (open && index === focus) {
    const maxHeight = box.fullHeight - 134;
    const width = Math.min(box.width * 0.88, maxHeight * ratio);
    return {
      x: box.width / 2,
      y: 16 + maxHeight / 2,
      width,
      height: width / ratio,
      skew: 0,
      opacity: 1,
    };
  }
  const along = (index - (count - 1) / 2) * box.gap + Math.sign(index - focus) * box.room;
  return {
    x: box.width / 2 + along,
    y: box.centerY - along * box.slope - (index === focus ? 12 : 0),
    width: box.cardWidth,
    height: box.cardHeight,
    skew: SKEW,
    opacity: open ? 0 : 1,
  };
}

const roundButton =
  'flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--fill)] text-black transition-colors duration-200 hover:bg-[var(--fill-hover)]';

// A row of standing cards to rifle through. The row parts around one piece, picked by moving the
// mouse along it or with the arrow keys. Touch screens get a slider, and can also tap or swipe.
// Clicking opens that piece at its full shape, and clicking or pinching it again zooms in.
// Items are `{ image, alt, title, detail, href }`, and only `image` and `alt` are required.
export default function CardRow({ items }) {
  const stageRef = useRef(null);
  const labelRef = useRef(null);
  const cardRefs = useRef([]);
  const positions = useRef(null);
  const frame = useRef(0);
  const press = useRef(null);
  const travel = useRef(0);
  const pressedWith = useRef(null);
  const lastFocus = useRef(0);
  const isTouch = useMediaQuery('(pointer: coarse)');
  const [focus, setFocus] = useState(0);
  const [open, setOpen] = useState(false);
  // While zoomed in on the open piece: `{ start }`, the point to magnify
  const [zoom, setZoom] = useState(null);
  const closeZoom = useCallback(() => setZoom(null), []);
  const reduceMotion = useReducedMotion();

  const count = items.length;
  const item = items[focus];
  const { width, height } = getImage(item.image);
  const ratio = width / height;

  const animateCards = useCallback(() => {
    cancelAnimationFrame(frame.current);
    let previous = performance.now();

    const step = (now) => {
      const stage = stageRef.current;
      if (!stage) return;
      const box = measure(stage, count, isTouch);
      const elapsed = Math.min(50, Math.max(0, now - previous));
      const amount = reduceMotion ? 1 : 1 - Math.exp(-elapsed / GLIDE_MS);
      previous = now;

      // New rows pour in from the top right
      positions.current ??= items.map((_, i) => ({
        ...getTarget(i, { count, focus, open, ratio }, box),
        x: box.width + 200 + i * 50,
        y: -160 - i * 20,
      }));

      let isMoving = false;
      positions.current.forEach((position, i) => {
        const target = getTarget(i, { count, focus, open, ratio }, box);
        for (const key in target) {
          const left = target[key] - position[key];
          if (Math.abs(left) < (key === 'opacity' ? 0.005 : 0.1)) {
            position[key] = target[key];
          } else {
            position[key] += left * amount;
            isMoving = true;
          }
        }
        const { style } = cardRefs.current[i];
        style.width = `${position.width}px`;
        style.height = `${position.height}px`;
        style.opacity = position.opacity;
        style.transform = `translate(${position.x - position.width / 2}px, ${
          position.y - position.height / 2
        }px) skewY(${position.skew}deg)`;
      });

      // The title continues the line of the piece's bottom edge
      if (labelRef.current) {
        const { x, y, width: cardWidth, height: cardHeight } = positions.current[focus];
        const left = x + cardWidth / 2 + LABEL_GAP;
        const top = y + cardHeight / 2 + (left - x) * SKEW_DROP;
        labelRef.current.style.transform = `translate(${left}px, ${top}px) skewY(${SKEW}deg)`;
      }
      if (isMoving) frame.current = requestAnimationFrame(step);
    };
    step(previous);
  }, [items, count, focus, open, ratio, reduceMotion, isTouch]);

  useLayoutEffect(() => {
    animateCards();
    const observer = new ResizeObserver(animateCards);
    observer.observe(stageRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [animateCards]);

  useEffect(() => {
    if (lastFocus.current !== focus) playSound('browse');
    lastFocus.current = focus;
  }, [focus]);
  useEffect(() => {
    if (open) playSound('open');
  }, [open]);
  useEffect(() => {
    if (zoom) playSound('zoom');
  }, [zoom]);

  // Keyboard focus follows the piece that stands out
  useEffect(() => {
    if (cardRefs.current.includes(document.activeElement)) {
      cardRefs.current[focus].focus({ preventScroll: true });
    }
  }, [focus]);

  useEffect(() => {
    if (zoom) return;
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'Escape') setOpen(false);
      // The slider handles its own arrow keys
      else if (event.target.tagName === 'INPUT') return;
      else if (event.key === 'ArrowRight') setFocus((i) => Math.min(count - 1, i + 1));
      else if (event.key === 'ArrowLeft') setFocus((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count, zoom]);

  const limit = (index) => Math.max(0, Math.min(count - 1, index));
  const turn = (amount) => setFocus((focus + amount + count) % count);

  const zoomInMiddle = () => {
    const rect = cardRefs.current[focus].getBoundingClientRect();
    setZoom({ start: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } });
  };

  const handlePointerDown = (event) => {
    // A second finger on the open piece starts a pinch
    const isPinch =
      open && press.current && !event.isPrimary && cardRefs.current[focus].contains(event.target);
    if (isPinch) {
      press.current = null;
      travel.current = TAP_SLOP;
      setZoom({ start: null });
      return;
    }
    press.current = { x: event.clientX, y: event.clientY, focus };
    pressedWith.current = event.pointerType;
    travel.current = 0;
  };

  const handlePointerMove = (event) => {
    if (press.current) {
      travel.current = Math.max(
        travel.current,
        Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y),
      );
    }
    if (open) return;
    if (event.pointerType !== 'mouse') {
      if (!press.current) return;
      const steps = Math.round((event.clientX - press.current.x) / SWIPE_STEP);
      setFocus(limit(press.current.focus + steps));
      return;
    }
    // Each piece is picked from the spot where it stands out, so it's always under the mouse.
    // Only sideways movement counts, since the cards overlap in upright strips.
    const { width: stageWidth, gap } = measure(stageRef.current, count, isTouch);
    const x = event.clientX - stageRef.current.getBoundingClientRect().left - stageWidth / 2;
    const position = x / gap + (count - 1) / 2;
    // Going a little past halfway before switching keeps small movements from changing the piece
    if (Math.abs(position - focus) > 0.65) setFocus(limit(Math.round(position)));
  };

  const handlePointerUp = (event) => {
    const swiped = press.current ? event.clientX - press.current.x : 0;
    press.current = null;
    if (open && event.pointerType !== 'mouse' && Math.abs(swiped) > 40) turn(swiped < 0 ? 1 : -1);
  };

  const handleClick = (event) => {
    // Key presses have no pointer, so no travel to check
    const isKey = event.detail === 0;
    if (!isKey && travel.current >= TAP_SLOP) return;
    // Without hovering, the first tap on a card makes it stand out and the next one opens it
    if (!isKey && !open && pressedWith.current !== 'mouse') {
      const tapped = cardRefs.current.indexOf(event.target.closest('button'));
      if (tapped !== focus) {
        if (tapped !== -1) setFocus(tapped);
        return;
      }
    }
    if (open && cardRefs.current[focus].contains(event.target)) {
      if (isKey) zoomInMiddle();
      else setZoom({ start: { x: event.clientX, y: event.clientY } });
      return;
    }
    setOpen(!open);
  };

  return (
    <div className="relative h-[calc(100svh-11.5rem)] min-h-[26rem] sm:min-h-[32rem] overflow-x-clip">
      <div
        ref={stageRef}
        role="group"
        aria-label="Pieces. Use the left and right arrow keys to browse, and Enter to open one."
        className="absolute inset-0 cursor-pointer touch-pan-y select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          press.current = null;
        }}
        onClick={handleClick}
      >
        {items.map(({ image, alt }, i) => {
          const isOpen = open && i === focus;
          return (
            <button
              key={image}
              ref={(card) => {
                cardRefs.current[i] = card;
              }}
              type="button"
              tabIndex={i === focus ? 0 : -1}
              aria-label={alt}
              aria-expanded={isOpen}
              // The front of the row is the bottom left
              style={{
                zIndex: isOpen ? count + 1 : count - i,
                backgroundColor: getImageColor(image),
              }}
              className={`absolute left-0 top-0 block overflow-hidden rounded-md dark:ring-1 dark:ring-[#fff]/15 shadow-[0_10px_24px_rgb(35_35_35/0.16)] will-change-transform ${
                isOpen ? 'cursor-zoom-in touch-none' : 'cursor-pointer'
              }`}
            >
              <img
                {...getImage(image)}
                // The large version only loads once a piece is opened
                sizes={isOpen ? '88vw' : '300px'}
                alt=""
                draggable={false}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          );
        })}
      </div>

      {open ? (
        <>
          <div
            key="actions"
            className="absolute right-4 top-3 z-30 flex flex-row-reverse gap-2 sm:flex-col sm:right-6"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className={roundButton}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={zoomInMiddle}
              className={roundButton}
            >
              <ZoomIn size={20} aria-hidden="true" />
            </button>
          </div>
          {zoom && (
            <ZoomView
              image={item.image}
              alt={item.alt}
              card={cardRefs.current[focus]}
              start={zoom.start}
              isTouch={isTouch}
              onClose={closeZoom}
            />
          )}
          <div className="absolute inset-x-4 bottom-3 z-10 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => turn(-1)}
              className={roundButton}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <div aria-live="polite" className="w-[24rem] min-w-0 text-center">
              {item.title && <p className="text-rg-sm-medium text-black">{item.title}</p>}
              {item.detail && <p className="text-sm-normal text-[var(--muted)]">{item.detail}</p>}
              <p className="text-sm-normal text-[var(--muted)]">
                {focus + 1} / {count}
              </p>
              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm-normal inline-flex items-center gap-1 text-black underline underline-offset-4"
                >
                  View on Behance
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
            <button type="button" aria-label="Next" onClick={() => turn(1)} className={roundButton}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </>
      ) : (
        <>
          <div
            // Without its own key, this would share an element with the buttons above, and its position
            key="label"
            ref={labelRef}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden min-[1200px]:block"
          >
            <Motion.div
              key={focus}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-0 left-0 w-56"
            >
              {item.title && <p className="text-rg-sm-medium text-black">{item.title}</p>}
              {item.detail && <p className="text-sm-normal text-[var(--muted)]">{item.detail}</p>}
            </Motion.div>
          </div>
          <div
            className={`pointer-events-none absolute inset-x-6 flex items-end justify-between gap-4 sm:inset-x-10 ${isTouch ? 'bottom-14' : 'bottom-4'}`}
          >
            <div>
              <div className="min-[1200px]:hidden">
                {item.title && <p className="text-rg-sm-medium text-black">{item.title}</p>}
                {item.detail && <p className="text-sm-normal text-[var(--muted)]">{item.detail}</p>}
              </div>
              <p className="text-sm-normal text-[var(--muted)]">
                {focus + 1} / {count}
              </p>
            </div>
            <p className="text-sm-normal flex-shrink-0 text-[var(--muted)]">
              {isTouch ? 'Tap to open' : 'Click to open'}
            </p>
          </div>
          {isTouch && (
            <input
              type="range"
              aria-label="Browse pieces"
              aria-valuetext={item.title}
              min={0}
              max={count - 1}
              value={focus}
              onChange={(event) => setFocus(Number(event.target.value))}
              className="row-slider absolute bottom-2 left-6 z-10 w-[calc(100%-3rem)] sm:left-10 sm:w-[calc(100%-5rem)]"
            />
          )}
        </>
      )}
    </div>
  );
}
