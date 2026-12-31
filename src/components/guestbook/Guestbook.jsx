import { useState } from 'react';
import { Link } from 'react-router-dom';
import useMediaQuery from '../sandbox/useMediaQuery';
import NoteForm from './NoteForm';
import NoteWall from './NoteWall';
import OpenBook from './OpenBook';
import PageTurner from './PageTurner';
import { PILL, PILL_DARK } from './styles';
import useBookPages from './useBookPages';
import useGuestbook from './useGuestbook';
import { playSound } from '../../sound';

const WELCOME = { id: 'welcome', name: 'Tra', text: 'You found it! Thanks for stopping by :)' };
const PAGE = 20;

// An open book with two notes to a page. `full` shows them on one long wall instead.
export default function Guestbook({ full = false }) {
  const { notes, isOpen } = useGuestbook();
  const [decoded, setDecoded] = useState(false);
  const [isWriting, setIsWriting] = useState(!full);
  const [hasAsked, setHasAsked] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const isSpread = useMediaQuery('(min-width: 768px)');
  const all = [WELCOME, ...notes];
  const pages = useBookPages(all, isSpread);

  return (
    <div className="flex flex-col gap-5">
      <p className="text-rg-sm-normal text-black">
        Every note here is written in binary. Drag the magnifying glass over the code to read it.
      </p>

      {full ? (
        <NoteWall notes={all.slice(0, limit)} decoded={decoded} />
      ) : (
        <OpenBook>
          <NoteWall
            notes={pages.shown}
            decoded={decoded}
            book={{ isSpread, turning: pages.turning, onTurn: pages.turn }}
          />
        </OpenBook>
      )}

      {/* Above the magnifying glass's handle, which can hang over the wall's edge */}
      <div className="relative z-10 flex flex-wrap items-center gap-2">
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
          onClick={() => {
            if (!decoded) playSound('decode');
            setDecoded(!decoded);
          }}
          className={PILL}
        >
          {decoded ? 'Back to binary' : 'Decode all'}
        </button>
        {full && all.length > limit && (
          <button type="button" onClick={() => setLimit(limit + PAGE)} className={PILL}>
            Show more
          </button>
        )}
        {!full && (
          <>
            <Link to="/guestbook" className={PILL}>
              See all notes
            </Link>
            <PageTurner {...pages} />
          </>
        )}
      </div>

      {isOpen && isWriting && <NoteForm autoFocus={hasAsked} onClose={() => setIsWriting(false)} />}
    </div>
  );
}
