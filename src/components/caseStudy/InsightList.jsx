import Reveal from '../motion/Reveal';

// Findings on the left, with the evidence beside them
export default function InsightList({ insights }) {
  return (
    <ol className="flex flex-col">
      {insights.map(({ title, description }) => (
        <Reveal
          as="li"
          key={title}
          className="grid grid-cols-1 gap-x-12 gap-y-3 border-t border-[var(--line-strong)] py-8 last:border-b md:grid-cols-2"
        >
          <h3 className="max-w-[24rem] text-balance text-lg-rg-normal">{title}</h3>
          <div className="text-[var(--muted)] md:pt-[0.1875rem]">{description}</div>
        </Reveal>
      ))}
    </ol>
  );
}
