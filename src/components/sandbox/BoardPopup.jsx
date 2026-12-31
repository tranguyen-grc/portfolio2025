import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { playSound } from '../../sound';

// Kept from the edges of the board, and from the object
const GAP = 12;
const OFFSET = 22;
const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

// Card that opens from an object on the sandbox board. When `floating` it sits beside the object,
// on whichever side has room, and stays inside the board. Otherwise it opens below the object.
// Must be a direct child of the object's `relative` wrapper. Escape, the close button and
// pressing anywhere else all call `onClose`.
export default function BoardPopup({
  boardRef,
  floating,
  label,
  onClose,
  className = '',
  children,
}) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  const [place, setPlace] = useState({ left: 0, top: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => playSound('popup'), []);

  const closeAndRefocus = () => {
    ref.current?.parentElement.querySelector('[aria-expanded="true"]')?.focus();
    closeRef.current();
  };

  useLayoutEffect(() => {
    if (!floating) return undefined;
    const update = () => {
      if (!ref.current || !boardRef.current) return;
      const { offsetWidth: width, offsetHeight: height } = ref.current;
      const board = boardRef.current.getBoundingClientRect();
      const item = ref.current.parentElement.getBoundingClientRect();
      const right = item.right + OFFSET;
      const left = item.left - OFFSET - width;
      const maxLeft = board.right - GAP - width;
      const x = right > maxLeft && left >= board.left + GAP ? left : Math.min(right, maxLeft);
      const y = clamp(
        item.top + (item.height - height) / 2,
        board.top + GAP,
        board.bottom - GAP - height,
      );
      setPlace({ left: x - item.left, top: y - item.top });
    };
    // The object may have just been dragged somewhere with less room
    const updateAfterDrag = () => requestAnimationFrame(update);
    update();
    window.addEventListener('pointerup', updateAfterDrag);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('pointerup', updateAfterDrag);
      window.removeEventListener('resize', update);
    };
  }, [floating, boardRef]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!ref.current?.parentElement.contains(event.target)) closeRef.current();
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeAndRefocus();
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 };

  return (
    <Motion.div
      ref={ref}
      role="group"
      aria-label={label}
      initial={hidden}
      animate={{ opacity: 1, scale: 1, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ ...hidden, transition: { duration: 0.12 } }}
      style={floating ? place : undefined}
      className={`rounded-[1.125rem] border border-[var(--popup-line)] bg-[var(--popup)] p-4 text-left shadow-[0_12px_28px_rgb(35_35_35/0.13)] ${
        floating ? 'absolute z-10' : 'relative mt-4'
      } ${className}`}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={closeAndRefocus}
        className="absolute right-2 top-2 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--popup-line)] bg-[var(--chip)] text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)]"
      >
        <X size={14} aria-hidden="true" />
      </button>
      {children}
    </Motion.div>
  );
}
