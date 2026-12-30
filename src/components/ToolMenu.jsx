import { useState } from 'react';
import { CodeXml, PenTool } from 'lucide-react';
import { Glass } from 'open-glass-ui';

import AeIcon from '../assets/AeIcon.svg';
import AiIcon from '../assets/AiIcon.svg';
import cssIcon from '../assets/cssIcon.svg';
import figmaIcon from '../assets/figmaIcon.svg';
import gitIcon from '../assets/gitIcon.svg';
import htmlIcon from '../assets/htmlIcon.svg';
import IdIcon from '../assets/IdIcon.svg';
import javaIcon from '../assets/javaIcon.svg';
import javascriptIcon from '../assets/javascriptIcon.svg';
import PsIcon from '../assets/PsIcon.svg';
import pythonIcon from '../assets/pythonIcon.svg';
import reactIcon from '../assets/reactIcon.svg';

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
    // Where the group waits while the other is showing: before it on the track, or after it
    offClass: '-translate-x-[calc(100%+2rem)] sm:translate-x-0 sm:-translate-y-[calc(100%+2rem)]',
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
    offClass: 'translate-x-[calc(100%+2rem)] sm:translate-x-0 sm:translate-y-[calc(100%+2rem)]',
  },
];

const slideClass =
  'duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

// Design-app style toolbar: each button slides in that group's tools, and swaps the skills
// beside them. The slide follows the bar, which is vertical, or horizontal on phones.
export default function ToolMenu() {
  const [active, setActive] = useState(GROUPS[0].label);

  return (
    <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-[4.5rem]">
      <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:flex-row">
        <Glass as="div" className="flex-shrink-0 rounded-[2rem] p-2">
          <div className="relative flex gap-2 sm:flex-col">
            {/* Marker behind the selected button */}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-0 h-12 w-12 rounded-full bg-[#232323] transition-[translate] ${slideClass} ${
                active === GROUPS[0].label
                  ? ''
                  : 'translate-x-14 sm:translate-x-0 sm:translate-y-14'
              }`}
            />
            {GROUPS.map(({ label, icon }) => {
              const Icon = icon;
              const isActive = label === active;
              return (
                <button
                  key={label}
                  type="button"
                  aria-label={`${label} tools and skills`}
                  aria-pressed={isActive}
                  onClick={() => setActive(label)}
                  className={`relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-black hover:bg-[#232323]/5'
                  }`}
                >
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </Glass>

        {/* Both groups share one grid cell, so the card keeps its size when they swap */}
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-[#dcddd7] bg-[#efefeb] p-4 sm:w-auto sm:p-5">
          {GROUPS.map(({ label, tools, offClass }) => (
            <ul
              key={label}
              aria-label={`${label} tools`}
              className={`col-start-1 row-start-1 grid grid-cols-4 content-start gap-x-1 gap-y-3 transition-[translate,visibility] sm:grid-cols-[repeat(4,5rem)] ${slideClass} ${
                label === active ? '' : `invisible ${offClass}`
              }`}
            >
              {tools.map(({ name, src }) => (
                <li key={name} className="group flex flex-col items-center gap-1">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6e6e1] transition-[translate,box-shadow] duration-200 ease-out group-hover:shadow-[0_6px_14px_rgb(35_35_35/0.12)] motion-safe:group-hover:-translate-y-0.5">
                    <img src={src} alt="" className="h-8 w-8 object-contain" />
                  </span>
                  <span className="text-tiny-normal text-center text-[#5f615a]">{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Slides along with the tools. The fade softens the edge, since there is no card here. */}
      <div className="grid max-w-[24rem] overflow-hidden lg:self-stretch">
        {GROUPS.map(({ label, skills, offClass }) => (
          <ul
            key={label}
            aria-label={`${label} skills`}
            className={`col-start-1 row-start-1 flex flex-wrap content-start gap-2 self-start transition-[translate,opacity,visibility] lg:self-center ${slideClass} ${
              label === active ? '' : `invisible opacity-0 ${offClass}`
            }`}
          >
            {skills.map((skill) => (
              <li
                key={skill}
                className="text-rg-sm-normal rounded-full bg-[#e6e6e1] px-4 py-1.5 text-black"
              >
                {skill}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
