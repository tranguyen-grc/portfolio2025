import { useCallback, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { getImage, getImageColor } from '../assets/images';
import { PHOTO_SIZES, PHOTOS } from './photos';
import { playSound } from '../sound';

// The three places a photo can hold, back to front. `pile` is where it rests in the stack,
// `spread` where it lands when the stack opens, and `lift` the spread photo under the cursor.
// Offsets are relative to the photo's own size, so they scale with the page.
const SLOTS = [
  {
    pile: { x: '7%', y: '-3%', rotate: 8, scale: 1 },
    spread: { x: '31.5%', y: '-31%', rotate: 3, scale: 0.5 },
    lift: { x: '29.8%', y: '-30.5%', rotate: 0, scale: 0.57 },
    delay: 0.08,
  },
  {
    pile: { x: '-7%', y: '1%', rotate: -7, scale: 1 },
    spread: { x: '31.5%', y: '26.7%', rotate: -2.5, scale: 0.5 },
    lift: { x: '29.8%', y: '25.2%', rotate: 0, scale: 0.57 },
    delay: 0.04,
  },
  {
    pile: { x: '0%', y: '2%', rotate: 2, scale: 1 },
    spread: { x: '-27.4%', y: '-10.7%', rotate: -2, scale: 0.62 },
    lift: { x: '-26.2%', y: '-12.1%', rotate: 0, scale: 0.68 },
    delay: 0,
  },
];
const FRONT = SLOTS.length - 1;

// Opening overshoots a little; closing is slower and settles without a bounce.
const SCATTER = { type: 'spring', stiffness: 247, damping: 18 };
const GATHER = { type: 'spring', stiffness: 144, damping: 20.5 };
const FOCUS = { type: 'spring', stiffness: 260, damping: 28 };

// Photos only lift once the pile has mostly opened, so they don't react while flying past.
const LIFT_AFTER_MS = 450;

// Pile of portrait photos that scatters on hover and gathers when the cursor leaves.
// While it is open, the photo under the cursor lifts, and clicking a photo swaps it with the
// front one. On touch screens and with the keyboard, each press toggles the pile, and tapping a
// photo gathers the pile with that photo on top.
export default function PhotoStack() {
  const [open, setOpen] = useState(false);
  // Image names by slot, back to front
  const [order, setOrder] = useState(() => PHOTOS.map(({ image }) => image));
  // Null until a photo first lifts, then its image name, or '' between photos.
  const [lifted, setLifted] = useState(null);
  // Images that have finished loading. The photos appear together once all of them have.
  const [loaded, setLoaded] = useState([]);
  const allLoaded = loaded.length === PHOTOS.length;
  const openedAt = useRef(0);
  const pressedWith = useRef(null);
  const reduceMotion = useReducedMotion();

  const markLoaded = useCallback((image) => {
    setLoaded((current) => (current.includes(image) ? current : [...current, image]));
  }, []);
  // An image from the cache can finish before React attaches onLoad
  const checkLoaded = useCallback(
    (img) => {
      if (img?.complete) markLoaded(img.dataset.name);
    },
    [markLoaded],
  );

  // The button covers the photos, so look underneath it for the topmost one.
  const photoAt = (event) =>
    document
      .elementsFromPoint(event.clientX, event.clientY)
      .map((element) => element.closest('[data-photo]'))
      .find(Boolean)?.dataset.photo ?? '';

  const bringToFront = (image) => {
    setOrder((current) => {
      const next = [...current];
      next[current.indexOf(image)] = current[FRONT];
      next[FRONT] = image;
      return next;
    });
  };

  const handleHover = (event, value) => {
    if (event.pointerType !== 'mouse') return;
    openedAt.current = event.timeStamp;
    setLifted(null);
    if (value) playSound('photos');
    setOpen(value);
  };

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse' || !open) return;
    if (event.timeStamp - openedAt.current < LIFT_AFTER_MS) return;
    const next = photoAt(event);
    setLifted((current) => (current === null && !next ? null : next));
  };

  const getTransition = (delay) => {
    if (reduceMotion) return { duration: 0 };
    if (!open) return GATHER;
    return lifted === null ? { ...SCATTER, delay } : FOCUS;
  };

  const handleClick = (event) => {
    // Keyboard clicks have a detail of 0
    const photo = open && event.detail !== 0 ? photoAt(event) : '';
    if (photo) bringToFront(photo);
    if (photo || !open) playSound('photos');

    setLifted(null);
    if (event.detail !== 0 && pressedWith.current === 'mouse') {
      // Hover already opens and closes the pile for a mouse. Hold off lifting while photos swap.
      openedAt.current = event.timeStamp;
      return;
    }
    setOpen((current) => !current);
  };

  return (
    <div
      className="relative isolate aspect-[4/5] w-full"
      onPointerEnter={(event) => handleHover(event, true)}
      onPointerMove={handleMove}
      onPointerLeave={(event) => handleHover(event, false)}
    >
      {PHOTOS.map(({ image, alt }) => {
        const slot = order.indexOf(image);
        const { pile, spread, lift, delay } = SLOTS[slot];
        const isLifted = lifted === image;
        return (
          <Motion.div
            key={image}
            data-photo={image}
            className="absolute inset-[8%] overflow-hidden rounded-[1.5rem] shadow-[0_10px_30px_rgb(35_35_35/0.18)]"
            // The photo's own color holds its place until it appears
            style={{
              zIndex: isLifted ? SLOTS.length : slot,
              backgroundColor: getImageColor(image),
            }}
            initial={false}
            animate={!open ? pile : isLifted ? lift : spread}
            transition={getTransition(delay)}
          >
            <img
              ref={checkLoaded}
              data-name={image}
              // Before the sources, so the browser picks the right one first time
              sizes={PHOTO_SIZES}
              {...getImage(image)}
              alt={alt}
              onLoad={() => markLoaded(image)}
              onError={() => markLoaded(image)}
              className={`h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                allLoaded ? '' : 'opacity-0'
              }`}
            />
          </Motion.div>
        );
      })}
      <button
        type="button"
        aria-label="Spread out photos"
        aria-pressed={open}
        className={`absolute inset-0 z-10 touch-manipulation rounded-[1.5rem] [-webkit-tap-highlight-color:transparent] ${
          lifted ? 'cursor-pointer' : 'cursor-default'
        }`}
        onPointerDown={(event) => {
          pressedWith.current = event.pointerType;
        }}
        onClick={handleClick}
      />
    </div>
  );
}
