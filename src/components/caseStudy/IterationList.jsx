import DrawnArrow from './DrawnArrow';
import FollowUp from './FollowUp';
import Reveal from '../motion/Reveal';

// The text version of BeforeAfter: what testing showed on the left, an arrow, and the change
// it led to on the right. On small screens the two stack and the arrow points down.
export default function IterationList({ iterations, accentClass }) {
  return (
    <ol className="flex flex-col gap-4">
      {iterations.map(({ title, finding, change }) => (
        <Reveal
          as="li"
          amount={0.35}
          key={title}
          className="grid grid-cols-1 gap-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:grid-cols-[1fr_1.5rem_1fr] md:gap-x-8"
        >
          <div className="flex flex-col gap-3">
            <h3 className="text-balance text-lg-rg-normal">{title}</h3>
            <p className="text-[var(--muted)]">{finding}</p>
          </div>
          <DrawnArrow
            size={24}
            className="rotate-90 place-self-center text-[var(--label)] md:rotate-0"
          />
          <FollowUp className="flex flex-col gap-3">
            {/* Same line height as the title opposite, so both columns start level */}
            <p
              className={`text-tiny-normal uppercase tracking-wider md:leading-[1.875rem] ${accentClass}`}
            >
              Iteration
            </p>
            <p>{change}</p>
          </FollowUp>
        </Reveal>
      ))}
    </ol>
  );
}
