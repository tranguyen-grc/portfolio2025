import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './motion/Reveal';

// Page section whose heading opens and closes its content. Starts open.
export default function CollapsibleSection({ title, children }) {
  const [open, setOpen] = useState(true);
  const contentId = useId();

  return (
    <section className="py-[5rem]">
      <Reveal as="h2" className="serif-heading text-black">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((current) => !current)}
          className="group flex cursor-pointer items-center gap-2 rounded-lg text-left"
        >
          {title}
          <ChevronDown
            size={22}
            strokeWidth={1.75}
            aria-hidden="true"
            className={`text-[var(--label)] transition-[rotate,color] duration-300 ease-out group-hover:text-[var(--ink)] motion-reduce:transition-none ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </Reveal>

      {/* Animating the row between 0fr and 1fr slides the content to its natural height */}
      <div
        id={contentId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
