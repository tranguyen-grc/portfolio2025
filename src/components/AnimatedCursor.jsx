import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import arrow from '../assets/cursors/cursor.gif';
import hand from '../assets/cursors/cursor-pointer.gif';

// `x` and `y` are the pixel in each 64px image that does the clicking
const ARROW = { src: arrow, x: 2, y: 2 };
const HAND = { src: hand, x: 5, y: 2 };
// Shown at half the images' size
const SCALE = 1 / 2;
const SIZE = 64 * SCALE;
const CLICKABLE = 'a, button, [data-draggable]';
// Embedded pages, such as the Spotify player, show their own cursor. The mouse isn't reported while
// it's inside one, so a [data-embed-shield] over the embed catches it arriving. index.css only
// keeps the shield up while the animated cursor shows, so hiding the cursor also lets clicks through.
const isEmbed = (target) => Boolean(target?.closest?.('iframe, [data-embed-shield]'));

// Replaces the mouse cursor with an animated one while mounted. Browsers can't animate a real
// cursor, so this hides it (see .custom-cursor in index.css) and moves an image in its place.
// Touch screens and visitors who prefer reduced motion keep their normal cursor.
export default function AnimatedCursor() {
  const cursorRef = useRef(null);
  const arrowRef = useRef(null);
  const handRef = useRef(null);

  useEffect(() => {
    if (
      !window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const root = document.documentElement;
    const cursor = cursorRef.current;
    const arrowImage = arrowRef.current;
    const handImage = handRef.current;
    const images = [arrowImage, handImage];
    let position = null;

    const hide = () => {
      position = null;
      cursor.style.visibility = 'hidden';
      root.classList.remove('custom-cursor');
    };

    const showOver = (target) => {
      const isClickable = Boolean(target?.closest?.(CLICKABLE));
      arrowImage.style.opacity = isClickable ? 0 : 1;
      handImage.style.opacity = isClickable ? 1 : 0;
    };

    const handleMove = (event) => {
      // Keep the normal cursor until both images have loaded
      if (
        event.pointerType !== 'mouse' ||
        isEmbed(event.target) ||
        images.some((image) => !image.naturalWidth)
      ) {
        hide();
        return;
      }
      position = { x: event.clientX, y: event.clientY };
      cursor.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      cursor.style.visibility = 'visible';
      root.classList.add('custom-cursor');
      showOver(event.target);
    };

    // Scrolling changes what is under a cursor that hasn't moved
    const handleScroll = () => {
      if (!position) return;
      const target = document.elementFromPoint(position.x, position.y);
      if (isEmbed(target)) hide();
      else showOver(target);
    };

    const handleOver = (event) => {
      if (isEmbed(event.target)) hide();
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerover', handleOver);
    window.addEventListener('scroll', handleScroll, { passive: true });
    root.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerover', handleOver);
      window.removeEventListener('scroll', handleScroll);
      root.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      root.classList.remove('custom-cursor');
    };
  }, []);

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ visibility: 'hidden' }}
    >
      {[
        { ...ARROW, ref: arrowRef },
        { ...HAND, ref: handRef },
      ].map(({ src, x, y, ref }) => (
        <img
          key={src}
          ref={ref}
          src={src}
          alt=""
          className="absolute max-w-none"
          style={{ width: SIZE, height: SIZE, left: -x * SCALE, top: -y * SCALE }}
        />
      ))}
    </div>,
    document.body,
  );
}
