import { useId, useState } from 'react';
import { CodeXml, PenTool } from 'lucide-react';
import { Glass } from 'open-glass-ui';

import AeIcon from '../../assets/AeIcon.svg';
import AiIcon from '../../assets/AiIcon.svg';
import cssIcon from '../../assets/cssIcon.svg';
import figmaIcon from '../../assets/figmaIcon.svg';
import gitIcon from '../../assets/gitIcon.svg';
import htmlIcon from '../../assets/htmlIcon.svg';
import IdIcon from '../../assets/IdIcon.svg';
import javaIcon from '../../assets/javaIcon.svg';
import javascriptIcon from '../../assets/javascriptIcon.svg';
import PsIcon from '../../assets/PsIcon.svg';
import pythonIcon from '../../assets/pythonIcon.svg';
import reactIcon from '../../assets/reactIcon.svg';

const GROUPS = [
  {
    label: 'Design',
    icon: PenTool,
    tools: [
      { name: 'Figma', src: figmaIcon },
      { name: 'Photoshop', src: PsIcon },
      { name: 'Illustrator', src: AiIcon },
      { name: 'InDesign', src: IdIcon },
      { name: 'After Effects', src: AeIcon },
    ],
    skills: [
      'Prototyping',
      'User Research',
      'Usability Testing',
      'Visual Design',
      'Design Systems',
    ],
    // Where the group waits while the other is showing: above it, or below it
    offClass: '-translate-y-[calc(100%+2rem)]',
  },
  {
    label: 'Code',
    icon: CodeXml,
    tools: [
      { name: 'Git', src: gitIcon },
      { name: 'HTML5', src: htmlIcon },
      { name: 'CSS3', src: cssIcon },
      { name: 'React', src: reactIcon },
      { name: 'JavaScript', src: javascriptIcon },
      { name: 'Python', src: pythonIcon },
      { name: 'Java', src: javaIcon },
    ],
    skills: [
      'Frontend Development',
      'Vibe Coding',
      'Data Visualization',
      'Responsive Design',
      'AI-Assisted Prototyping',
    ],
    offClass: 'translate-y-[calc(100%+2rem)]',
  },
];

const slideClass =
  'duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

// Design-app style toolbar docked on the sandbox. Each button slides out that group's tools and
// skills, and pressing it again tucks them away. The bar is horizontal until the board layout.
export default function ToolDock() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(GROUPS[0].label);
  const cardId = useId();

  const handleClick = (label) => {
    setOpen(!open || label !== active);
    setActive(label);
  };

  return (
    <div
      className="z-[1000] flex w-full flex-col items-start gap-3 md:col-span-2 xl:absolute xl:left-6 xl:top-6 xl:w-auto xl:flex-row"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      <div className="flex items-center gap-3 xl:w-16 xl:flex-col">
        <Glass as="div" className="flex-shrink-0 rounded-[2rem] p-2">
          <div className="relative flex gap-2 xl:flex-col">
            {/* Marker behind the open group's button */}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 h-12 w-12 rounded-full bg-[var(--ink)] transition-[translate,opacity] ${slideClass} ${
                active === GROUPS[0].label
                  ? ''
                  : 'translate-x-14 xl:translate-x-0 xl:translate-y-14'
              } ${open ? '' : 'opacity-0'}`}
            />
            {GROUPS.map(({ label, icon }) => {
              const Icon = icon;
              const isActive = open && label === active;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} tools and skills`}
                  aria-expanded={isActive}
                  aria-controls={cardId}
                  onClick={() => handleClick(label)}
                  className={`relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 ${
                    isActive ? 'text-[var(--on-ink)]' : 'text-black hover:bg-[var(--ink)]/5'
                  }`}
                >
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </Glass>
        <h2 className="text-sm-normal text-[var(--muted)] xl:text-center">Tools + Skills</h2>
      </div>

      {/* Both groups share one grid cell, so the card keeps its size when they swap */}
      <div
        id={cardId}
        className={`w-full overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--raised)] p-4 shadow-[0_16px_34px_rgb(35_35_35/0.14)] transition-[translate,opacity,visibility] sm:max-w-[24.5rem] sm:p-5 xl:absolute xl:left-[4.875rem] xl:top-0 xl:w-[24.5rem] ${slideClass} ${
          open ? 'grid' : 'invisible hidden opacity-0 xl:grid xl:-translate-x-9'
        }`}
      >
        {GROUPS.map(({ label, tools, skills, offClass }) => (
          <div
            key={label}
            className={`col-start-1 row-start-1 transition-[translate,visibility] ${slideClass} ${
              label === active ? '' : `invisible ${offClass}`
            }`}
          >
            <ul aria-label={`${label} tools`} className="grid grid-cols-4 gap-x-1 gap-y-3">
              {tools.map(({ name, src }) => (
                <li key={name} className="group flex flex-col items-center gap-1">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[var(--fill)] transition-[translate,box-shadow] duration-200 ease-out group-hover:shadow-[0_6px_14px_rgb(35_35_35/0.12)] motion-safe:group-hover:-translate-y-0.5">
                    <img src={src} alt="" className="h-[1.875rem] w-[1.875rem] object-contain" />
                  </span>
                  <span className="text-tiny-normal text-center text-[var(--muted)]">{name}</span>
                </li>
              ))}
            </ul>
            <ul aria-label={`${label} skills`} className="mt-5 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="text-sm-normal rounded-full bg-[var(--fill)] px-3 py-1 text-black"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
