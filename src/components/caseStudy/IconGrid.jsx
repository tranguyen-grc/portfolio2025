import Reveal from '../motion/Reveal';

// One panel split into cells by hairlines, each with an icon on a small tinted tile.
// The lines are the panel's own background showing through 1px gaps between cells.
export default function IconGrid({ items }) {
  return (
    <Reveal
      as="ul"
      rise={0}
      className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.text} className="bg-[var(--surface)] p-6">
            <Reveal className="flex flex-col gap-5">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.tileClass}`}
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="max-w-[20rem] text-balance text-lg-rg-normal text-black">
                {item.text}
              </span>
            </Reveal>
          </li>
        );
      })}
    </Reveal>
  );
}
