import { ChevronLeft, ChevronRight } from 'lucide-react';

const BUTTON =
  'text-black grid size-10 cursor-pointer place-items-center rounded-full bg-[var(--fill)] transition-[background-color,opacity] duration-200 enabled:hover:bg-[var(--fill-hover)] disabled:cursor-default disabled:opacity-40';

// Previous and next buttons for the book. On small screens they get a row of their own.
export default function PageTurner({ current, count, turn }) {
  return (
    <div className="order-first flex w-full items-center justify-center gap-3 md:order-none md:ml-auto md:w-auto">
      <button
        type="button"
        aria-label="Previous page"
        disabled={current === 0}
        onClick={() => turn(-1)}
        className={BUTTON}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <span aria-live="polite" className="text-sm-normal min-w-10 text-center text-[var(--muted)]">
        <span className="sr-only">Page </span>
        {current + 1} / {count}
      </span>
      <button
        type="button"
        aria-label="Next page"
        disabled={current === count - 1}
        onClick={() => turn(1)}
        className={BUTTON}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
