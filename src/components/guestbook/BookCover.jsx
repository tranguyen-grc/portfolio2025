// Front of the guestbook. Sizes follow the font size in `className`.
export default function BookCover({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`book-cover relative flex h-full w-full flex-col justify-end rounded-l-[0.15em] rounded-r-[0.4em] p-[0.7em] pl-[1em] text-left text-[var(--on-book)] ${className}`}
    >
      {/* "Hi" */}
      <span className="mb-[0.7em] whitespace-pre font-mono text-[0.36em] leading-[1.25] opacity-75">
        {'0100 1000\n0110 1001'}
      </span>
      <span className="font-['Fraunces',Georgia,serif] leading-[0.95] tracking-[-0.035em]">
        Guest
        <br />
        book.
      </span>
    </span>
  );
}
