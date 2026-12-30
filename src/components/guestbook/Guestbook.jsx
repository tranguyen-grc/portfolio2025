import { useState } from 'react';
import { Link } from 'react-router-dom';
import useMediaQuery from '../sandbox/useMediaQuery';
import NoteForm from './NoteForm';
import NoteWall from './NoteWall';
import OpenBook from './OpenBook';
import { PILL, PILL_DARK } from './styles';
import useGuestbook from './useGuestbook';

const LATEST = 3;
// Leaves room for the form on small screens
const LATEST_SMALL = 1;
const PAGE = 20;

// An open book with the latest few notes. `full` shows them all on a plain wall instead, a page at
// a time.
export default function Guestbook({ full = false }) {
  const { notes, isOpen } = useGuestbook();
  const [decoded, setDecoded] = useState(false);
  const [isWriting, setIsWriting] = useState(!full);
  const [hasAsked, setHasAsked] = useState(false);
  const [pageLimit, setPageLimit] = useState(PAGE);
  const isSmall = useMediaQuery('(max-width: 767px)');
  const bookLimit = isSmall ? LATEST_SMALL : LATEST;
  const limit = full ? pageLimit : bookLimit;
  const hasMore = notes.length > limit;
  const wall = <NoteWall notes={notes.slice(0, limit)} decoded={decoded} inBook={!full} />;

  return (
    <div className="flex flex-col gap-5">
      <p className="text-rg-sm-normal text-black">
        Every note here is written in binary. Drag the magnifying glass over the code to read it.
      </p>

      {full ? wall : <OpenBook>{wall}</OpenBook>}

      {/* Above the magnifying glass's handle, which can hang over the wall's edge */}
      <div className="relative z-10 flex flex-wrap gap-2">
        {isOpen && !isWriting && (
          <button
            type="button"
            onClick={() => {
              setHasAsked(true);
              setIsWriting(true);
            }}
            className={PILL_DARK}
          >
            Leave a note
          </button>
        )}
        <button
          type="button"
          aria-pressed={decoded}
          onClick={() => setDecoded(!decoded)}
          className={PILL}
        >
          {decoded ? 'Back to binary' : 'Decode all'}
        </button>
        {hasMore &&
          (full ? (
            <button type="button" onClick={() => setPageLimit(limit + PAGE)} className={PILL}>
              Show more
            </button>
          ) : (
            <Link to="/guestbook" className={PILL}>
              See all notes
            </Link>
          ))}
      </div>

      {isOpen && isWriting && <NoteForm autoFocus={hasAsked} onClose={() => setIsWriting(false)} />}
    </div>
  );
}
