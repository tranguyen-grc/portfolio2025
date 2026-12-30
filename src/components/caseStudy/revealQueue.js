import { createContext } from 'react';

// Reveals wait until this is true, so the title can lead on page load
export const RevealReadyContext = createContext(true);

// How long the surrounding Reveal waits its turn, for elements that play after it
export const RevealDelayContext = createContext(0);

export const EASE_OUT = [0.22, 1, 0.36, 1];

const STEP = 0.09; // seconds between blocks that come into view together
const MAX_DELAY = 0.5; // keeps blocks from lagging behind a fast scroll

let nextStart = 0;

const now = () => performance.now() / 1000;

// Gives each block its turn: blocks arriving together get increasing delays
export function claimDelay() {
  const delay = Math.min(Math.max(nextStart - now(), 0), MAX_DELAY);
  nextStart = now() + delay + STEP;
  return delay;
}

// Makes the next reveals wait this many seconds
export function holdReveals(seconds) {
  nextStart = now() + seconds;
}
