import { useEffect, useRef, useState } from 'react';
import { animate, motion as Motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { playSound } from '../../sound';

const TIDY = { type: 'spring', stiffness: 170, damping: 24 };

// One object on the sandbox board. It can be dragged within the board when `draggable`, and
// goes back to its place when `tidyCount` changes. `className` sets that place.
export default function BoardItem({
  boardRef,
  draggable,
  tidyCount,
  topLayer,
  className = '',
  children,
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [layer, setLayer] = useState(0);
  const wasDragged = useRef(false);
  const reduceMotion = useReducedMotion();

  // The last object moved or clicked stays on top
  const bringToFront = () => {
    topLayer.current += 1;
    setLayer(topLayer.current);
  };

  useEffect(() => {
    // Without dragging, objects sit in a plain grid
    const transition = draggable && !reduceMotion ? TIDY : { duration: 0 };
    const animations = [animate(x, 0, transition), animate(y, 0, transition)];
    return () => animations.forEach((animation) => animation.stop());
  }, [tidyCount, draggable, reduceMotion, x, y]);

  return (
    <Motion.div
      data-draggable={draggable || undefined}
      drag={draggable}
      dragConstraints={boardRef}
      dragElastic={0}
      dragMomentum={false}
      onPointerDownCapture={() => {
        wasDragged.current = false;
      }}
      onDragStart={() => {
        wasDragged.current = true;
        bringToFront();
        playSound('pickUp');
      }}
      onDragEnd={() => playSound('putDown')}
      // Letting go after a drag shouldn't also click whatever is under the cursor
      onClickCapture={(event) => {
        if (!wasDragged.current || event.detail === 0) {
          bringToFront();
          return;
        }
        event.preventDefault();
        event.stopPropagation();
      }}
      style={{ x, y, zIndex: layer }}
      className={`${draggable ? 'cursor-grab select-none active:cursor-grabbing' : ''} ${className}`}
    >
      {children}
    </Motion.div>
  );
}
