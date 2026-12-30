import { useEffect, useState } from 'react';
import { holdReveals, RevealReadyContext } from './revealQueue';

// The title gets this head start, in seconds, before the rest of the page follows
const TITLE_LEAD = 0.35;
// Longest wait for the title font, in milliseconds, before starting without it
const FONT_TIMEOUT = 600;

// Wraps a page so its RevealTitle plays first and every Reveal follows.
// Set `hasTitle` to false on pages without one, so their content starts right away.
export default function RevealPage({ hasTitle = true, children }) {
  const [ready, setReady] = useState(!hasTitle);

  // Start once the title font is in, so the title doesn't change shape mid-animation
  useEffect(() => {
    if (!hasTitle) return;
    let cancelled = false;
    Promise.race([
      document.fonts.load('350 2rem Fraunces').catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT)),
    ]).then(() => {
      if (cancelled) return;
      holdReveals(TITLE_LEAD);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [hasTitle]);

  return <RevealReadyContext.Provider value={ready}>{children}</RevealReadyContext.Provider>;
}
