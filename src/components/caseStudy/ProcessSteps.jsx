import { ArrowRight } from 'lucide-react';
import Reveal from '../motion/Reveal';
import TagList from './TagList';

// Phases side by side with an arrow between them, each listing the methods used in it.
// On small screens the phases stack and the arrow points down.
export default function ProcessSteps({ steps }) {
  return (
    <ol className="grid grid-cols-1 gap-x-20 gap-y-8 md:grid-cols-2">
      {steps.map(({ title, methods }, index) => (
        <Reveal as="li" key={title} className="relative">
          <h3 className="border-b border-[var(--line-strong)] pb-4 text-lg-rg-normal">{title}</h3>
          <ul className="flex flex-col gap-4 pt-5">
            {methods.map(({ name, tags }) => (
              <li key={name} className="flex flex-col gap-2.5">
                {name}
                {tags && <TagList tags={tags} />}
              </li>
            ))}
          </ul>
          {index < steps.length - 1 && (
            // From md up, this fills the 5rem column gap, level with the headings
            <div className="flex pt-8 text-[var(--label)] md:absolute md:left-full md:top-0 md:h-[1.875rem] md:w-20 md:items-center md:justify-center md:pt-0">
              <ArrowRight
                size={22}
                strokeWidth={1.75}
                className="rotate-90 md:rotate-0"
                aria-hidden="true"
              />
            </div>
          )}
        </Reveal>
      ))}
    </ol>
  );
}
