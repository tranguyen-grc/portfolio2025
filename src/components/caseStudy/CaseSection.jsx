import Reveal from '../motion/Reveal';

// Only the heading animates here. Blocks inside bring their own Reveal, so nothing moves twice.
export default function CaseSection({ id, title, accentClass, children }) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-heading`}
      className="flex scroll-mt-32 flex-col gap-[2.75rem] text-rg-sm-normal text-black outline-none"
    >
      <Reveal as="h2" id={`${id}-heading`} className={`serif-heading ${accentClass}`}>
        {title}
      </Reveal>
      {children}
    </section>
  );
}
