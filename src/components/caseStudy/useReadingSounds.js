import { useCallback, useEffect, useRef } from 'react';
import { playSound } from '../../sound';

// Without scrolling for this long, in milliseconds, a jump from the menu has arrived
const SETTLE_MS = 200;
// Skimming past several sections at once ticks only this often, in milliseconds
const TICK_GAP_MS = 400;

// A soft tick the first time the reader scrolls into each section, and a chime the first time they
// reach the end, which is the last sound. Returns a function that keeps a jump from the section menu silent.
export default function useReadingSounds(activeIndex) {
  const furthest = useRef(-1);
  const lastTick = useRef(-Infinity);
  const jumpTimer = useRef(null);
  const isFinished = useRef(false);

  const muteJump = useCallback(() => {
    clearTimeout(jumpTimer.current);
    jumpTimer.current = setTimeout(() => {
      jumpTimer.current = null;
    }, SETTLE_MS);
  }, []);

  useEffect(() => {
    if (activeIndex <= furthest.current) return;
    furthest.current = activeIndex;
    const now = performance.now();
    if (isFinished.current || jumpTimer.current) return;
    if (now - lastTick.current < TICK_GAP_MS) return;
    lastTick.current = now;
    playSound('section');
  }, [activeIndex]);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const isDown = window.scrollY > lastY;
      lastY = window.scrollY;
      if (jumpTimer.current) {
        muteJump();
        return;
      }
      if (isFinished.current || !isDown) return;
      const content = document.querySelector('[data-case-study]');
      if (content.getBoundingClientRect().bottom > window.innerHeight) return;
      isFinished.current = true;
      playSound('finished');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(jumpTimer.current);
      jumpTimer.current = null;
    };
  }, [muteJump]);

  return muteJump;
}
