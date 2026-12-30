import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT, RevealReadyContext } from './revealQueue';

const LINE_STEP = 0.12;

// Page title that rises into place line by line. Lines depend on the screen width, so they
// are read from where each word lands once the font is ready.
export default function RevealTitle({ children: text, className, ...props }) {
  const ready = useContext(RevealReadyContext);
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [lineOfWord, setLineOfWord] = useState(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    if (!ready) return;
    const tops = [...ref.current.children].map((word) => word.offsetTop);
    const lines = [...new Set(tops)];
    setLineOfWord(tops.map((top) => lines.indexOf(top)));
  }, [ready, text]);

  return (
    // Labelled as a whole, so screen readers don't read it word by word
    <h1 {...props} ref={ref} aria-label={text} className={`relative ${className}`}>
      {words.flatMap((word, index) => [
        index > 0 && ' ',
        // The padding leaves room for descenders inside the clipped area
        <span
          key={index}
          aria-hidden="true"
          className="-m-[0.15em] inline-block overflow-hidden p-[0.15em] align-top"
        >
          <Motion.span
            className="inline-block"
            initial={reduceMotion ? false : { y: '125%' }}
            animate={reduceMotion || lineOfWord ? { y: 0 } : undefined}
            transition={{
              duration: 0.8,
              ease: EASE_OUT,
              delay: (lineOfWord?.[index] ?? 0) * LINE_STEP,
            }}
          >
            {word}
          </Motion.span>
        </span>,
      ])}
    </h1>
  );
}
