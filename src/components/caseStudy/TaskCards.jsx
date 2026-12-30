import Reveal from '../motion/Reveal';

// Separate cards, one per user task, each with its own tint
export default function TaskCards({ tasks }) {
  return (
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {tasks.map(({ title, description, tintClass }) => (
        <Reveal
          as="li"
          key={title}
          className={`flex flex-col gap-3 rounded-2xl border p-6 ${tintClass}`}
        >
          <h3 className="text-balance text-lg-rg-normal">{title}</h3>
          <p className="text-[var(--muted)]">{description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
