import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { X } from 'lucide-react';
import BookCover from './BookCover';
import Guestbook from './Guestbook';
import useGuestbook from './useGuestbook';
import { playSound } from '../../sound';

const FADE = {
  open: { opacity: 1, transition: { duration: 0.3 } },
  // Waits for the book to close
  closed: { opacity: 0, transition: { duration: 0.25, delay: 0.3 } },
};

// The open guestbook, over a blurred page
function GuestbookDialog({ onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    // Keeps the page behind from scrolling, or shifting when its scrollbar goes
    const root = document.documentElement;
    const app = document.getElementById('root');
    const scrollbar = window.innerWidth - root.clientWidth;
    const opener = document.activeElement;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbar}px`;
    app.inert = true;
    closeRef.current.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      root.style.overflow = '';
      root.style.paddingRight = '';
      app.inert = false;
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  // Clicking around the book closes it, unless that would throw away a note
  const handlePointerDown = (event) => {
    if (event.target.closest('[data-panel] > *')) return;
    const isWriting = [...dialogRef.current.querySelectorAll('input')].some(({ value }) => value);
    if (!isWriting) onClose();
  };

  return (
    <Motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Guestbook"
      variants={FADE}
      initial="closed"
      animate="open"
      exit="closed"
      onClick={handlePointerDown}
      className="fixed inset-0 z-[1000] overflow-y-auto overflow-x-hidden overscroll-contain bg-[color-mix(in_srgb,var(--bg-white)_72%,transparent)] backdrop-blur-xl"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close guestbook"
        onClick={onClose}
        className="text-black fixed right-4 top-4 z-20 grid size-10 cursor-pointer place-items-center rounded-full bg-[var(--fill)] transition-colors hover:bg-[var(--fill-hover)] sm:right-6 sm:top-6"
      >
        <X size={18} aria-hidden="true" />
      </button>
      <div
        data-panel=""
        className="mx-auto flex min-h-full max-w-[66rem] flex-col justify-center px-6 py-[4.5rem] sm:px-10"
      >
        <Guestbook />
      </div>
    </Motion.div>
  );
}

// A closed book for the sandbox board that opens the guestbook when clicked
export default function GuestbookBook() {
  // Also loads the notes, so they're ready when the book opens
  const { isOpen: canWrite } = useGuestbook();
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={canWrite ? 'Guestbook: leave a note' : 'Open the guestbook'}
        onClick={() => {
          playSound('book');
          setIsOpen(true);
        }}
        className="group relative block cursor-pointer rounded-lg outline-offset-8"
      >
        <span
          aria-hidden="true"
          className={`absolute right-full top-4 mr-2 flex -rotate-6 flex-col items-end text-[var(--book-ink)] transition-opacity duration-500 ${
            canWrite ? '' : 'opacity-0'
          }`}
        >
          <span className="handwritten whitespace-nowrap text-right">
            Leave
            <br />a note
          </span>
          <svg
            viewBox="0 0 56 26"
            width="48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-1 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          >
            <path d="M3 5 C12 24 34 26 52 13" />
            <path d="M42 11.5 L52.5 12.5 L49.5 22.5" />
          </svg>
        </span>

        <span
          aria-hidden="true"
          className="closed-book block h-[10rem] w-[7.75rem] xl:h-[8.75rem] xl:w-[6.75rem]"
        >
          <span className="closed-book-back" />
          <span className="closed-book-pages" />
          <span className="closed-book-front">
            <BookCover className="text-[1.3rem] xl:text-[1.125rem]" />
          </span>
        </span>
      </button>

      {createPortal(
        <AnimatePresence>{isOpen && <GuestbookDialog onClose={close} />}</AnimatePresence>,
        document.body,
      )}
    </>
  );
}
