import { useCallback, useLayoutEffect, useRef } from 'react';
import useMediaQuery from '../sandbox/useMediaQuery';
import { BookPages, TurningPages } from './BookPages';
import MagnifyingGlass from './MagnifyingGlass';
import NoteList from './NoteList';
import { GLASS_RADIUS, GLASS_ZOOM } from './styles';

const GLIDE = '0.45s cubic-bezier(0.22, 1, 0.36, 1)';
// Decoding everything builds up along with its sound
const DECODE = '0.95s cubic-bezier(0.6, 0, 0.3, 1)';
const KEY_STEP = 16;
const SWIPE = 40;
const MOVES = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

// Notes in binary, with a magnifying glass to drag over them. Two copies of the notes sit on top
// of each other: the digits, and a sheet with the letters. Only the part of the sheet inside the
// glass shows, slightly enlarged. Between them, a red disc under the glass washes out the digits.
// `book` lays the notes out on its pages: { isSpread, turning, onTurn }.
export default function NoteWall({ notes, decoded, book }) {
  const wallRef = useRef(null);
  const sheetRef = useRef(null);
  const lettersRef = useRef(null);
  const redRef = useRef(null);
  const glassRef = useRef(null);
  const position = useRef(null);
  const grip = useRef(null);
  const swipe = useRef(null);
  const isSmall = useMediaQuery('(max-width: 639px)');
  const scale = isSmall ? 0.75 : 1;
  const turning = book?.turning;
  const renderNotes = (show) =>
    book ? (
      <BookPages notes={notes} show={show} isSpread={book.isSpread} />
    ) : (
      <div className="p-5 sm:p-7">
        <NoteList notes={notes} show={show} />
      </div>
    );

  // Centers the glass on a point of the wall, as near as fits
  const place = useCallback(
    (x, y, glide = false) => {
      const { clientWidth: width, clientHeight: height } = wallRef.current;
      const radius = GLASS_RADIUS * scale;
      // The glass may hang a little over the wall's edges
      const edge = radius * 0.75;
      const next = { x: clamp(x, edge, width - edge), y: clamp(y, edge, height - edge) };
      position.current = next;

      const sheet = sheetRef.current;
      const letters = lettersRef.current;
      const motion = decoded ? DECODE : GLIDE;
      sheet.style.transition = glide ? `clip-path ${motion}, color 0.4s` : 'none';
      letters.style.transition = glide ? `transform ${motion}` : 'none';

      // Decoding everything widens the circle until it covers the wall
      const reach = decoded ? Math.hypot(width, height) : radius;
      const zoom = decoded ? 1 : GLASS_ZOOM;
      sheet.style.clipPath = `circle(${reach}px at ${next.x}px ${next.y}px)`;
      // Enlarges around the center of the glass
      letters.style.transform = `translate(${next.x * (1 - zoom)}px, ${
        next.y * (1 - zoom)
      }px) scale(${zoom})`;
      [redRef.current, glassRef.current].forEach(({ style }) => {
        style.transition = glide ? `transform ${GLIDE}, opacity 0.3s` : 'none';
        style.transform = `translate(${next.x}px, ${next.y}px)`;
      });
    },
    [decoded, scale],
  );

  // Starts over the beginning of the welcome note, and keeps its place when the wall changes size
  useLayoutEffect(() => {
    const settle = (glide) => {
      const welcome = sheetRef.current.querySelector('.binary-text > *');
      const { x, y } = position.current ?? {
        x: 0,
        // Nothing is written on a blank page
        y: welcome ? welcome.offsetTop + welcome.offsetHeight / 2 : 0,
      };
      place(x, y, glide);
    };
    // Nothing to glide from the first time
    settle(Boolean(position.current));
    let isFirst = true;
    const observer = new ResizeObserver(() => {
      if (!isFirst) settle(false);
      isFirst = false;
    });
    observer.observe(wallRef.current);
    return () => observer.disconnect();
  }, [place]);

  // The book keeps the height of its fullest page so far, so the buttons under it stay put
  useLayoutEffect(() => {
    if (book) wallRef.current.style.minHeight = `${wallRef.current.offsetHeight}px`;
  });

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grip.current = {
      x: position.current.x - event.clientX,
      y: position.current.y - event.clientY,
    };
  };

  const handlePointerMove = (event) => {
    if (!grip.current) return;
    place(event.clientX + grip.current.x, event.clientY + grip.current.y);
  };

  const letGo = () => {
    grip.current = null;
  };

  const handleKeyDown = (event) => {
    const move = MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    place(position.current.x + move[0] * KEY_STEP, position.current.y + move[1] * KEY_STEP);
  };

  // Swiping turns the page on touch screens
  const handleWallPointerDown = (event) => {
    swipe.current =
      book && event.pointerType !== 'mouse' && !glassRef.current.contains(event.target)
        ? { x: event.clientX, y: event.clientY }
        : null;
  };

  const handleWallPointerUp = (event) => {
    if (!swipe.current) return;
    const x = event.clientX - swipe.current.x;
    const y = event.clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y) * 1.5) book.onTurn(x < 0 ? 1 : -1);
  };

  // Clicking the wall brings the glass over, which saves a long drag
  const handleWallClick = (event) => {
    if (decoded || glassRef.current.contains(event.target)) return;
    const rect = wallRef.current.getBoundingClientRect();
    place(event.clientX - rect.left, event.clientY - rect.top, true);
  };

  return (
    // The glass may hang over the wall, but not widen the page. The book's dialog sees to that itself.
    <div className={book ? '' : '-mx-6 overflow-x-clip px-6 sm:-mx-10 sm:px-10'}>
      <ul className="sr-only">
        {notes.map(({ id, name, text }) => (
          <li key={id}>
            {name}: {text}
          </li>
        ))}
      </ul>

      <div
        ref={wallRef}
        onClick={handleWallClick}
        onPointerDown={handleWallPointerDown}
        onPointerUp={handleWallPointerUp}
        onPointerCancel={() => {
          swipe.current = null;
        }}
        data-decoded={decoded || undefined}
        className={`note-wall relative select-none rounded-2xl ${
          book
            ? 'grid min-h-[23rem] touch-pan-y md:min-h-[24rem]'
            : 'min-h-64 bg-[var(--raised)] shadow-[inset_0_0_0_1px_var(--line)]'
        }`}
      >
        {turning ? (
          <div className="note-wall-turning grid">
            <TurningPages
              {...turning}
              key={turning.key}
              show={decoded ? 'letters' : 'digits'}
              isSpread={book.isSpread}
            />
          </div>
        ) : (
          <div className="note-wall-digits">{renderNotes('digits')}</div>
        )}
        <div
          ref={redRef}
          className={`pointer-events-none absolute left-0 top-0 ${decoded ? 'opacity-0' : ''}`}
        >
          <div
            style={{
              width: GLASS_RADIUS * 2 * scale,
              height: GLASS_RADIUS * 2 * scale,
              translate: '-50% -50%',
            }}
            className="note-wall-red absolute rounded-full"
          />
        </div>
        <div
          ref={sheetRef}
          className={`note-wall-sheet absolute inset-0 overflow-hidden rounded-2xl ${
            turning ? 'invisible' : ''
          }`}
        >
          <div ref={lettersRef} className="origin-top-left">
            {renderNotes('letters')}
          </div>
        </div>
        <div
          ref={glassRef}
          className={`absolute left-0 top-0 ${decoded ? 'pointer-events-none opacity-0' : ''}`}
        >
          <button
            type="button"
            data-draggable=""
            disabled={decoded}
            aria-label="Magnifying glass. Move it over the code with the arrow keys."
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={letGo}
            onPointerCancel={letGo}
            onKeyDown={handleKeyDown}
            style={{
              width: GLASS_RADIUS * 2 * scale,
              height: GLASS_RADIUS * 2 * scale,
              translate: '-50% -50%',
            }}
            className="pointer-events-none absolute cursor-grab touch-none rounded-full outline-offset-[12px] active:cursor-grabbing"
          >
            <span className="absolute left-1/2 top-1/2">
              <MagnifyingGlass scale={scale} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
