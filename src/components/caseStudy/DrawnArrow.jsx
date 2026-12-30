import { useContext } from 'react';
import { motion as Motion } from 'framer-motion';
import { RevealDelayContext } from '../motion/revealQueue';

const draw = (start, duration) => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: (revealDelay) => {
    const delay = revealDelay + start;
    return {
      pathLength: 1,
      opacity: 1,
      transition: { delay, duration, ease: 'easeOut', opacity: { delay, duration: 0.01 } },
    };
  },
});

const shaft = draw(0.4, 0.3);
const head = draw(0.62, 0.22);

// Right arrow that draws itself when the Reveal around it plays
export default function DrawnArrow({ size = 24, className = '' }) {
  const revealDelay = useContext(RevealDelayContext);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <Motion.path d="M5 12h14" custom={revealDelay} variants={shaft} />
      <Motion.path d="m12 5 7 7-7 7" custom={revealDelay} variants={head} />
    </svg>
  );
}
