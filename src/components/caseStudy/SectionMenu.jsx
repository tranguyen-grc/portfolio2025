import { useEffect, useState } from 'react';
import { Glass } from 'open-glass-ui';
import BackLink from '../BackLink';
import useReadingSounds from './useReadingSounds';

// A section becomes current once its top passes this fraction of the window height
const ACTIVE_LINE = 0.35;

// Back link and fixed table of contents, on a glass tab sticking out from the left edge of the window. Hidden below 1200px, where there is no gutter.
export default function SectionMenu({ sections, accentClass }) {
  const [activeId, setActiveId] = useState(null);
  const activeIndex = sections.findIndex(({ id }) => id === activeId);
  const muteJump = useReadingSounds(activeIndex);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * ACTIVE_LINE;
      const current = sections.findLast(
        ({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= line,
      );
      setActiveId(current?.id ?? null);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sections]);

  const handleClick = (e, id) => {
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    muteJump();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    // Keyboard users continue from the section they jumped to
    section.focus({ preventScroll: true });
  };

  return (
    <div className="fixed left-6 top-36 z-10 hidden min-[1200px]:block">
      <BackLink to="/" page="Work" />
      {/* The panel's left end stays outside the window, so it looks attached to the edge */}
      <Glass
        as="nav"
        aria-label="Case study sections"
        className="-ml-14 mt-5 w-[12.5rem] rounded-[1.5rem] py-4 pl-14 pr-4"
      >
        <div className="relative">
          {/* Marker line: as tall as one item, and moved down by whole items plus their gaps */}
          <span
            aria-hidden="true"
            className={`absolute -left-3 top-0 h-[1.5625rem] w-0.5 rounded-full bg-current transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${accentClass} ${
              activeIndex < 0 ? 'opacity-0' : ''
            }`}
            style={{ transform: `translateY(calc(${Math.max(activeIndex, 0)} * (100% + 0.5rem)))` }}
          />
          <ul className="flex flex-col gap-2">
            {sections.map(({ id, label }) => {
              const isActive = id === activeId;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleClick(e, id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`text-sm-normal block py-0.5 transition-colors duration-200 ${
                      isActive ? accentClass : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Glass>
    </div>
  );
}
