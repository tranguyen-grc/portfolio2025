import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NoteForm from './NoteForm';
import NoteWall from './NoteWall';
import { PILL, PILL_DARK } from './styles';
import useGuestbook from './useGuestbook';

const LATEST = 3;
const PAGE = 20;

// The footer shows the latest few notes. `full` shows them all, a page at a time.
export default function Guestbook({ full = false }) {
  const { pathname } = useLocation();
  const { notes, isOpen } = useGuestbook();
  const [decoded, setDecoded] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const [limit, setLimit] = useState(full ? PAGE : LATEST);
  const hasMore = notes.length > limit;

  return (
    <div className="flex flex-col gap-5">
      <p className="text-rg-sm-normal text-black">
        Every note here is written in binary. Drag the magnifying glass over the code to read it.
      </p>

      <NoteWall notes={notes.slice(0, limit)} decoded={decoded} />

      {/* Above the magnifying glass's handle, which can hang over the wall's edge */}
      <div className="relative z-10 flex flex-wrap gap-2">
        {isOpen && !isWriting && (
          <button type="button" onClick={() => setIsWriting(true)} className={PILL_DARK}>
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
            <button type="button" onClick={() => setLimit(limit + PAGE)} className={PILL}>
              Show more
            </button>
          ) : (
            <Link to="/guestbook" state={{ from: pathname }} className={PILL}>
              See all notes
            </Link>
          ))}
      </div>

      {isWriting && <NoteForm onClose={() => setIsWriting(false)} />}
    </div>
  );
}
