import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { getImage, getImageColor } from '../assets/images';
import { playSound } from '../sound';

const MOVE_MS = 320;
// Pointer travel, in pixels, that makes a click a drag
const TAP_SLOP = 6;
// Every image can be magnified at least this much
const MIN_MAX_SCALE = 2.5;
const BUTTON_STEP = 1.5;
const KEY_PAN = 80;
// A pause this long, in milliseconds, ends one scroll or pinch and lets the next one make a sound
const GESTURE_GAP = 250;
const ARROWS = {
  ArrowLeft: [1, 0],
  ArrowRight: [-1, 0],
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// The image's size at scale 1, where all of it fits in the window
function getFit(ratio) {
  const width = Math.min(window.innerWidth, window.innerHeight * ratio);
  return { width, height: width / ratio };
}

const buttonClass =
  'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--fill)] text-black shadow-[0_4px_14px_rgb(0_0_0/0.18)] transition-colors duration-200 hover:bg-[var(--fill-hover)] disabled:cursor-default disabled:opacity-50 disabled:hover:bg-[var(--fill)]';

// Full-window view for looking closely at an image. It grows out of `card`, the element showing
// the image on the page, and shrinks back into it on closing. `start` is the point to magnify, in
// window coordinates. Without one, two fingers are already pinching the card.
export default function ZoomView({ image, alt, card, start, isTouch, onClose }) {
  const imageRef = useRef(null);
  const closeRef = useRef(null);
  // Scale, and the image's distance from the middle of the window
  const view = useRef({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map());
  const travel = useRef(0);
  const isClosing = useRef(false);
  const lastZoom = useRef(0);
  const [shown, setShown] = useState(false);
  const [limits, setLimits] = useState({ atMin: false, atMax: false });
  const reduceMotion = useReducedMotion();
  const { width, height } = getImage(image);
  const ratio = width / height;

  const getMaxScale = useCallback(
    () => Math.max(MIN_MAX_SCALE, (1.25 * width) / getFit(ratio).width),
    [width, ratio],
  );

  const apply = useCallback(
    (next, { animated = false, free = false } = {}) => {
      const fit = getFit(ratio);
      if (!free) {
        // Keep the image covering the window, or centered where it's smaller
        const roomX = Math.max(0, (fit.width * next.scale - window.innerWidth) / 2);
        const roomY = Math.max(0, (fit.height * next.scale - window.innerHeight) / 2);
        next = { ...next, x: clamp(next.x, -roomX, roomX), y: clamp(next.y, -roomY, roomY) };
      }
      view.current = next;
      const { style } = imageRef.current;
      style.width = `${fit.width}px`;
      style.height = `${fit.height}px`;
      style.transition =
        animated && !reduceMotion ? `transform ${MOVE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : '';
      style.transform = `translate(-50%, -50%) translate(${next.x}px, ${next.y}px) scale(${next.scale})`;
      setLimits({ atMin: next.scale <= 1.01, atMax: next.scale >= getMaxScale() - 0.01 });
    },
    [ratio, reduceMotion, getMaxScale],
  );

  // Changes the scale while the given point of the window stays over the same spot
  const zoomTo = useCallback(
    (scale, point, options) => {
      const { scale: from, x, y } = view.current;
      const px = point ? point.x - window.innerWidth / 2 : 0;
      const py = point ? point.y - window.innerHeight / 2 : 0;
      const change = scale / from;
      apply({ scale, x: px - (px - x) * change, y: py - (py - y) * change }, options);
    },
    [apply],
  );

  // One whoosh for each step, or for each whole scroll or pinch
  const playZoom = useCallback((isGesture) => {
    const now = performance.now();
    if (!isGesture || now - lastZoom.current > GESTURE_GAP) playSound('zoom');
    lastZoom.current = now;
  }, []);

  const zoomBy = useCallback(
    (factor) => {
      const { scale } = view.current;
      const next = clamp(scale * factor, 1, getMaxScale());
      if (Math.abs(next - scale) > 0.01) playZoom();
      zoomTo(next, null, { animated: true });
    },
    [getMaxScale, playZoom, zoomTo],
  );

  // The view that lines up with the card on the page
  const getCardView = useCallback(() => {
    const rect = card.getBoundingClientRect();
    return {
      scale: rect.width / getFit(ratio).width,
      x: rect.left + rect.width / 2 - window.innerWidth / 2,
      y: rect.top + rect.height / 2 - window.innerHeight / 2,
    };
  }, [card, ratio]);

  const close = useCallback(() => {
    if (isClosing.current) return;
    isClosing.current = true;
    playZoom();
    setShown(false);
    apply(getCardView(), { animated: true, free: true });
    setTimeout(onClose, reduceMotion ? 0 : MOVE_MS);
  }, [apply, getCardView, onClose, playZoom, reduceMotion]);

  useLayoutEffect(() => {
    // Opening already made the sound for a pinch that's still going
    lastZoom.current = performance.now();
    apply(getCardView(), { free: true });
    // Lets the browser place the image before it starts to move
    imageRef.current.getBoundingClientRect();
    setShown(true);
    if (start) zoomTo(Math.min(getMaxScale(), MIN_MAX_SCALE), start, { animated: true });
    // Only when opening
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Everything behind is out of reach until this closes
  useEffect(() => {
    const page = document.getElementById('root');
    page.inert = true;
    closeRef.current.focus({ preventScroll: true });
    return () => {
      page.inert = false;
      card.focus({ preventScroll: true });
    };
  }, [card]);

  useEffect(() => {
    const active = pointers.current;

    const handleMove = (event) => {
      const known = active.get(event.pointerId);
      // Fingers that came down on the card before this opened are only seen once they move
      if (!known && (event.pointerType !== 'touch' || isClosing.current)) return;
      const point = { x: event.clientX, y: event.clientY };
      if (!known) {
        active.set(event.pointerId, point);
        return;
      }
      if (isClosing.current) return;

      const other = [...active].find(([id]) => id !== event.pointerId)?.[1];
      active.set(event.pointerId, point);
      travel.current += Math.hypot(point.x - known.x, point.y - known.y);

      const share = other ? 0.5 : 1;
      const { scale, x, y } = view.current;
      const moved = {
        scale,
        x: x + (point.x - known.x) * share,
        y: y + (point.y - known.y) * share,
      };
      if (!other) {
        apply(moved);
        return;
      }
      view.current = moved;
      const before = Math.hypot(known.x - other.x, known.y - other.y);
      const after = Math.hypot(point.x - other.x, point.y - other.y);
      const next = clamp(scale * (after / Math.max(1, before)), 0.3, getMaxScale());
      if (next !== scale) playZoom(true);
      const middle = { x: (point.x + other.x) / 2, y: (point.y + other.y) / 2 };
      zoomTo(next, middle, { free: next < 1 });
    };

    const handleEnd = (event) => {
      if (!active.delete(event.pointerId) || active.size > 0 || isClosing.current) return;
      const { scale } = view.current;
      // Pinching it smaller than it was on the page puts it back
      if (scale < Math.min(0.95, getCardView().scale * 0.97)) close();
      else if (scale < 1) zoomTo(1, null, { animated: true });
    };

    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const { scale, x, y } = view.current;
      if (event.key === 'Escape') close();
      else if (event.key === '+' || event.key === '=') zoomBy(BUTTON_STEP);
      else if (event.key === '-') zoomBy(1 / BUTTON_STEP);
      else if (ARROWS[event.key]) {
        const [dx, dy] = ARROWS[event.key];
        apply({ scale, x: x + dx * KEY_PAN, y: y + dy * KEY_PAN }, { animated: true });
        event.preventDefault();
      }
    };

    const handleWheel = (event) => {
      event.preventDefault();
      if (isClosing.current) return;
      // Trackpad pinches arrive as small wheel steps with Ctrl held
      const speed = event.ctrlKey ? 0.01 : 0.0016;
      const pixels = event.deltaMode === 1 ? event.deltaY * 30 : event.deltaY;
      const next = clamp(view.current.scale * Math.exp(-pixels * speed), 1, getMaxScale());
      if (next !== view.current.scale) playZoom(true);
      zoomTo(next, { x: event.clientX, y: event.clientY });
    };

    const handleResize = () => {
      if (!isClosing.current) zoomTo(clamp(view.current.scale, 1, getMaxScale()));
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleEnd);
    window.addEventListener('pointercancel', handleEnd);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleEnd);
      window.removeEventListener('pointercancel', handleEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', handleResize);
    };
  }, [apply, close, getCardView, getMaxScale, playZoom, zoomBy, zoomTo]);

  const fadeClass = `transition-opacity duration-300 motion-reduce:transition-none ${
    shown ? '' : 'opacity-0'
  }`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Close-up: ${alt}`}
      className="fixed inset-0 z-[1100] touch-none select-none overflow-hidden"
      onPointerDown={(event) => {
        if (event.target.closest('button') || event.button !== 0) return;
        if (pointers.current.size === 0) travel.current = 0;
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      }}
      onClick={(event) => {
        if (event.target.closest('button') || travel.current >= TAP_SLOP) return;
        if (event.target === imageRef.current && view.current.scale <= 1.01) {
          const point = { x: event.clientX, y: event.clientY };
          playZoom();
          zoomTo(Math.min(getMaxScale(), MIN_MAX_SCALE), point, { animated: true });
        } else close();
      }}
    >
      <div aria-hidden="true" className={`absolute inset-0 bg-[var(--bg-white)] ${fadeClass}`} />
      <img
        ref={imageRef}
        {...getImage(image)}
        sizes="2000px"
        alt={alt}
        draggable={false}
        // The version already on the page shows until the largest one arrives
        style={{
          backgroundColor: getImageColor(image),
          backgroundImage: `url("${card.querySelector('img').currentSrc}")`,
          backgroundSize: '100% 100%',
        }}
        className={`absolute left-1/2 top-1/2 max-w-none ${
          limits.atMin ? 'cursor-zoom-in' : 'cursor-grab active:cursor-grabbing'
        }`}
      />

      <button
        ref={closeRef}
        type="button"
        aria-label="Close zoom"
        onClick={close}
        className={`${buttonClass} absolute right-4 top-4 sm:right-6 sm:top-6 ${fadeClass}`}
      >
        <X size={20} aria-hidden="true" />
      </button>
      <div
        className={`pointer-events-none absolute inset-x-4 bottom-5 flex items-center justify-center gap-3 ${fadeClass}`}
      >
        <button
          type="button"
          aria-label="Zoom out"
          disabled={limits.atMin}
          onClick={() => zoomBy(1 / BUTTON_STEP)}
          className={`${buttonClass} pointer-events-auto`}
        >
          <Minus size={20} aria-hidden="true" />
        </button>
        <p className="text-sm-normal rounded-full bg-[var(--fill)] px-4 py-2 text-[var(--muted)] shadow-[0_4px_14px_rgb(0_0_0/0.18)]">
          {isTouch ? 'Pinch to zoom, drag to move' : 'Scroll to zoom, drag to move'}
        </p>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={limits.atMax}
          onClick={() => zoomBy(BUTTON_STEP)}
          className={`${buttonClass} pointer-events-auto`}
        >
          <Plus size={20} aria-hidden="true" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
