import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { NOTES_PER_PAGE } from './BookPages';
import { playSound } from '../../sound';

// Splits the notes into openings of the book and keeps track of the one showing. `turning` holds
// the two openings on either side of a page while it turns.
export default function useBookPages(notes, isSpread) {
  const reduceMotion = useReducedMotion();
  // Kept as the first note showing, so the place holds when the screen changes size
  const [first, setFirst] = useState(0);
  const [previous, setPrevious] = useState(null);

  const size = isSpread ? NOTES_PER_PAGE * 2 : NOTES_PER_PAGE;
  // There is always a page to turn, even if it's still blank
  const count = Math.max(2, Math.ceil(notes.length / size));
  const current = Math.min(Math.floor(first / size), count - 1);
  const notesAt = (index) => notes.slice(index * size, (index + 1) * size);

  const turn = useCallback(
    (step) => {
      const next = current + step;
      if (next < 0 || next >= count) return;
      playSound('page');
      setPrevious(reduceMotion ? null : current * size);
      setFirst(next * size);
    },
    [current, count, size, reduceMotion],
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      // The magnifying glass and the form use the arrow keys too
      if (event.defaultPrevented || event.target.tagName === 'INPUT') return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight') turn(1);
      else if (event.key === 'ArrowLeft') turn(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [turn]);

  const from = previous === null ? current : Math.floor(previous / size);
  const turning =
    from === current
      ? null
      : {
          key: `${from}-${current}`,
          earlier: notesAt(Math.min(from, current)),
          later: notesAt(Math.max(from, current)),
          isForward: current > from,
          onDone: () => setPrevious(null),
        };

  return { shown: notesAt(current), turning, turn, current, count };
}
