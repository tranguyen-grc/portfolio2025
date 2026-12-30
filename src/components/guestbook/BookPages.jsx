import { motion as Motion } from 'framer-motion';
import NoteList from './NoteList';

const TURN = { duration: 0.7, ease: [0.45, 0.05, 0.25, 1] };

export const NOTES_PER_PAGE = 2;

const HALF = 'w-1/2';
const FACE = 'relative [grid-area:1/1] [backface-visibility:hidden]';

function Page({ notes, show, className = '' }) {
  return (
    <div className={`p-7 md:p-10 ${className}`}>
      <NoteList notes={notes} show={show} />
    </div>
  );
}

const left = (notes) => notes.slice(0, NOTES_PER_PAGE);
const right = (notes) => notes.slice(NOTES_PER_PAGE);

// The notes on the open pages: two side by side in a spread, or one
export function BookPages({ notes, show, isSpread }) {
  if (!isSpread) return <Page notes={notes} show={show} />;
  return (
    <div className="flex">
      <Page notes={left(notes)} show={show} className={HALF} />
      <Page notes={right(notes)} show={show} className={HALF} />
    </div>
  );
}

// One leaf turning between two openings of the book. Going back plays the same turn in reverse,
// so `earlier` and `later` are in the book's order whichever way it goes.
export function TurningPages({ earlier, later, isForward, show, isSpread, onDone }) {
  const flat = 0;
  // A single page is gone from view once it's edge on
  const turned = isSpread ? -180 : -95;

  return (
    <div className="grid [perspective:2200px]">
      <div className="flex [grid-area:1/1]">
        {isSpread ? (
          <>
            <Page notes={left(earlier)} show={show} className={HALF} />
            <Page notes={right(later)} show={show} className={HALF} />
          </>
        ) : (
          <Page notes={later} show={show} className="w-full" />
        )}
      </div>

      <Motion.div
        initial={{ rotateY: isForward ? flat : turned }}
        animate={{ rotateY: isForward ? turned : flat }}
        transition={TURN}
        onAnimationComplete={onDone}
        className={`grid origin-left [grid-area:1/1] [transform-style:preserve-3d] ${
          isSpread ? 'ml-auto w-1/2' : ''
        }`}
      >
        <div className={FACE}>
          <div
            className={`book-page book-page-right absolute inset-y-2.5 right-2.5 rounded-r-lg ${
              isSpread ? 'left-0' : 'left-2.5'
            }`}
          />
          <Page notes={isSpread ? right(earlier) : earlier} show={show} className="relative" />
        </div>
        {isSpread && (
          <div className={`${FACE} [transform:rotateY(180deg)]`}>
            <div className="book-page book-page-left absolute inset-y-2.5 left-2.5 right-0 rounded-l-lg" />
            <Page notes={left(later)} show={show} className="relative" />
          </div>
        )}
      </Motion.div>
    </div>
  );
}
