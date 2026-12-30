import { useContext, useEffect, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { claimDelay, EASE_OUT, RevealDelayContext, RevealReadyContext } from './revealQueue';

const variants = {
  hidden: ({ rise }) => ({ opacity: 0, y: rise }),
  visible: ({ delay }) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT, delay },
  }),
};

// Fades a block in with a small rise, once, when it scrolls into view. Blocks that arrive
// together play in page order. `amount` is how much of the block must be visible first.
// Motion elements inside can define their own `hidden` and `visible` variants to follow along,
// adding RevealDelayContext to their delay.
export default function Reveal({ as = 'div', rise = 16, amount = 'some', children, ...props }) {
  const ready = useContext(RevealReadyContext);
  const reduceMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const [delay, setDelay] = useState(null);

  useEffect(() => {
    if (inView && ready) setDelay((current) => current ?? claimDelay());
  }, [inView, ready]);

  const Component = Motion[as];

  return (
    <Component
      {...props}
      custom={{ rise, delay: delay ?? 0 }}
      variants={variants}
      initial={reduceMotion ? 'visible' : 'hidden'}
      animate={reduceMotion || delay !== null ? 'visible' : 'hidden'}
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true, amount, margin: '0px 0px -8% 0px' }}
    >
      <RevealDelayContext.Provider value={delay ?? 0}>{children}</RevealDelayContext.Provider>
    </Component>
  );
}
