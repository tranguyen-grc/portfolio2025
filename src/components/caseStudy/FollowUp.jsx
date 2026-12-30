import { useContext } from 'react';
import { motion as Motion } from 'framer-motion';
import { EASE_OUT, RevealDelayContext } from '../motion/revealQueue';

const variants = {
  hidden: { opacity: 0, x: -12 },
  visible: (revealDelay) => ({
    opacity: 1,
    x: 0,
    transition: { delay: revealDelay + 0.7, duration: 0.55, ease: EASE_OUT },
  }),
};

// The second half of a pair: appears after the DrawnArrow in the same Reveal
export default function FollowUp({ as = 'div', ...props }) {
  const revealDelay = useContext(RevealDelayContext);
  const Component = Motion[as];
  return <Component {...props} custom={revealDelay} variants={variants} />;
}
