import { motion as Motion, useReducedMotion } from 'framer-motion';
import useMediaQuery from '../sandbox/useMediaQuery';
import BookCover from './BookCover';

const EASE = [0.4, 0, 0.2, 1];
const OPEN_TIME = 0.85;
const CLOSE_TIME = 0.45;

const timed = (open, closed) => ({
  open: { ...open, transition: { duration: OPEN_TIME, ease: EASE, delay: 0.1 } },
  closed: { ...closed, transition: { duration: CLOSE_TIME, ease: EASE } },
});

// The closed book is centered, then moves over as it opens to make room for the left page
const SLIDE = timed({ x: '0%' }, { x: '-25%' });
const FLIP = timed({ rotateY: 0 }, { rotateY: 180 });
// Small screens show one page, so the cover swings out of the way
const SWING = timed({ rotateY: -105, opacity: 0 }, { rotateY: 0, opacity: 1 });
const WRITING = {
  open: { opacity: 1, transition: { duration: 0.35, delay: OPEN_TIME } },
  closed: { opacity: 0, transition: { duration: 0.12 } },
};

const FACE = 'absolute inset-0 [backface-visibility:hidden]';

// The guestbook's cover and pages, with `children` written across them. Opens and closes along
// with the nearest parent that animates between `open` and `closed`.
export default function OpenBook({ children }) {
  const isSpread = useMediaQuery('(min-width: 768px)');
  const reduceMotion = useReducedMotion();
  // Leaving out the variants shows the book already open
  const variants = (value) => (reduceMotion ? undefined : value);

  return (
    <Motion.div
      key={isSpread ? 'spread' : 'page'}
      variants={variants(isSpread ? SLIDE : undefined)}
      className="relative [perspective:2200px]"
    >
      <div
        className={`absolute inset-y-0 right-0 rounded-r-2xl bg-[var(--book)] py-2.5 pr-2.5 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.35)] ${
          isSpread ? 'w-1/2' : 'w-full rounded-l-md pl-2.5'
        }`}
      >
        <div className="book-page book-page-right h-full rounded-r-lg" />
      </div>

      {isSpread && (
        <Motion.div
          variants={variants(FLIP)}
          className="absolute inset-y-0 left-0 w-1/2 origin-right [transform-style:preserve-3d]"
        >
          <div
            className={`${FACE} rounded-l-2xl bg-[var(--book)] py-2.5 pl-2.5 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.35)]`}
          >
            <div className="book-page book-page-left h-full rounded-l-lg" />
          </div>
          {!reduceMotion && (
            <div className={`${FACE} [transform:rotateY(180deg)]`}>
              <BookCover className="text-[2.25rem]" />
            </div>
          )}
        </Motion.div>
      )}

      <Motion.div variants={variants(WRITING)} className="relative">
        {children}
      </Motion.div>

      {!isSpread && !reduceMotion && (
        <Motion.div
          variants={SWING}
          className="pointer-events-none absolute inset-0 origin-left"
          aria-hidden="true"
        >
          <BookCover className="text-[2.25rem]" />
        </Motion.div>
      )}
    </Motion.div>
  );
}
