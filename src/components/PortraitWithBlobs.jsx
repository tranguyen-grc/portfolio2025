import { useEffect, useRef } from 'react';
import {
  motion as Motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import portrait from '../assets/portraitColor.svg';

// How close the cursor must be to attract a blob, as a fraction of the portrait's width
const PULL_RANGE = 0.95;
// How much of the distance to the cursor a blob covers when the cursor is right next to it
const PULL_STRENGTH = 0.7;
// Longest a blob can stretch toward the cursor (0.2 = 20%)
const MAX_STRETCH = 0.2;

// home:   resting offset from the portrait's center, as fractions of its width
// spring: how eagerly the blob follows, and how much it wobbles when it settles
// idle:   gentle bob (px), size change (1 = no change) and seconds per cycle
const BLOBS = [
  {
    className: 'h-20 w-20 sm:h-28 sm:w-28 md:h-40 md:w-40 bg-[var(--blob-sand)] blur-lg md:blur-xl',
    home: { x: -0.263, y: -0.31 },
    spring: { stiffness: 110, damping: 11, mass: 0.8 },
    idle: { bob: -14, scale: 1.08, duration: 5 },
  },
  {
    className:
      'h-28 w-28 sm:h-36 sm:w-36 md:h-52 md:w-52 bg-[var(--blob-gray)] blur-xl md:blur-2xl',
    home: { x: 0.233, y: 0.302 },
    spring: { stiffness: 80, damping: 12, mass: 1 },
    idle: { bob: 12, scale: 1.07, duration: 6 },
  },
  {
    className:
      'h-20 w-20 sm:h-24 sm:w-24 md:h-36 md:w-36 bg-[var(--blob-olive)] blur-lg md:blur-xl',
    home: { x: 0.172, y: -0.112 },
    spring: { stiffness: 140, damping: 11, mass: 0.7 },
    idle: { bob: -16, scale: 1.1, duration: 4.5 },
  },
];

function Blob({ className, home, spring, idle, cursorX, cursorY, active, width, still }) {
  // Fraction of the way to the cursor: strongest up close, fading to 0 at PULL_RANGE
  const pull = useTransform(() => {
    const dx = cursorX.get() - home.x * width.get();
    const dy = cursorY.get() - home.y * width.get();
    const distance = Math.min(Math.hypot(dx, dy) / (PULL_RANGE * width.get()), 1);
    return active.get() * PULL_STRENGTH * (1 - distance ** 2) ** 2;
  });
  const targetX = useTransform(() => (cursorX.get() - home.x * width.get()) * pull.get());
  const targetY = useTransform(() => (cursorY.get() - home.y * width.get()) * pull.get());
  const offsetX = useSpring(targetX, spring);
  const offsetY = useSpring(targetY, spring);

  const x = useTransform(() => home.x * width.get() + offsetX.get());
  const y = useTransform(() => home.y * width.get() + offsetY.get());

  // The further a blob is pulled from home, the more it stretches in that direction
  const stretch = useTransform(() =>
    Math.min(Math.hypot(offsetX.get(), offsetY.get()) / 400, MAX_STRETCH),
  );
  const rotate = useTransform(() => (Math.atan2(offsetY.get(), offsetX.get()) * 180) / Math.PI);
  const scaleX = useTransform(() => 1 + stretch.get());
  const scaleY = useTransform(() => 1 - stretch.get() * 0.6);

  return (
    <Motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-0 w-0"
      style={{ x, y }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2 w-fit">
        <Motion.div
          animate={still ? { y: 0, scale: 1 } : { y: [0, idle.bob, 0], scale: [1, idle.scale, 1] }}
          transition={
            still
              ? { duration: 0 }
              : { duration: idle.duration, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <Motion.div className={`rounded-full ${className}`} style={{ rotate, scaleX, scaleY }} />
        </Motion.div>
      </div>
    </Motion.div>
  );
}

export default function PortraitWithBlobs() {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const width = useMotionValue(464);
  // Cursor position relative to the portrait's center, in px
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  // 1 while the cursor is in the hero, 0 otherwise
  const active = useMotionValue(0);

  useEffect(() => {
    const container = containerRef.current;
    const observer = new ResizeObserver(([entry]) => {
      width.set(entry.contentRect.width);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [width]);

  useEffect(() => {
    if (reduceMotion) return;

    const container = containerRef.current;
    // Respond across the whole hero, not just over the portrait
    const hero = container.closest('section') ?? container;
    const release = () => active.set(0);

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      cursorX.set(e.clientX - (rect.left + rect.width / 2));
      cursorY.set(e.clientY - (rect.top + rect.height / 2));
      active.set(1);
    };

    hero.addEventListener('pointermove', handlePointerMove);
    hero.addEventListener('pointerleave', release);
    return () => {
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', release);
      release();
    };
  }, [reduceMotion, cursorX, cursorY, active]);

  return (
    <div ref={containerRef} className="relative mx-auto aspect-[464/488] w-full max-w-[38rem]">
      {BLOBS.map((blob) => (
        <Blob
          key={blob.className}
          {...blob}
          cursorX={cursorX}
          cursorY={cursorY}
          active={active}
          width={width}
          still={reduceMotion}
        />
      ))}

      {/* Portrait */}
      <div className="relative z-[2] w-full overflow-hidden rounded-xl">
        <img src={portrait} alt="Tra Nguyen" className="h-full w-full object-cover" />
      </div>
    </div>
  );
}
