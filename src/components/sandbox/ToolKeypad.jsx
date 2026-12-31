import { useState } from 'react';

import AeIcon from '../../assets/AeIcon.svg';
import AiIcon from '../../assets/AiIcon.svg';
import clipStudioIcon from '../../assets/clipStudioIcon.webp';
import cssIcon from '../../assets/cssIcon.svg';
import figmaIcon from '../../assets/figmaIcon.svg';
import gitIcon from '../../assets/gitIcon.svg';
import htmlIcon from '../../assets/htmlIcon.svg';
import IdIcon from '../../assets/IdIcon.svg';
import javaIcon from '../../assets/javaIcon.svg';
import javascriptIcon from '../../assets/javascriptIcon.svg';
import procreateIcon from '../../assets/procreateIcon.webp';
import PsIcon from '../../assets/PsIcon.svg';
import pythonIcon from '../../assets/pythonIcon.svg';
import reactIcon from '../../assets/reactIcon.svg';
import tailwindIcon from '../../assets/tailwindIcon.svg';
import Caption from './Caption';
import { playSound } from '../../sound';

const SIDES = ['Design', 'Code'];

// Each key has a design tool on its front and a code tool on its back. The first key is double
// wide on the design side, where it covers the second one.
const KEYS = [
  { Design: { name: 'Figma', src: figmaIcon }, Code: { name: 'Git', src: gitIcon } },
  { Code: { name: 'HTML5', src: htmlIcon } },
  { Design: { name: 'Photoshop', src: PsIcon }, Code: { name: 'CSS3', src: cssIcon } },
  { Design: { name: 'Illustrator', src: AiIcon }, Code: { name: 'React', src: reactIcon } },
  { Design: { name: 'InDesign', src: IdIcon }, Code: { name: 'JavaScript', src: javascriptIcon } },
  { Design: { name: 'After Effects', src: AeIcon }, Code: { name: 'Python', src: pythonIcon } },
  { Design: { name: 'Procreate', src: procreateIcon }, Code: { name: 'Java', src: javaIcon } },
  {
    Design: { name: 'Clip Studio Paint', src: clipStudioIcon },
    Code: { name: 'Tailwind CSS', src: tailwindIcon },
  },
];

const SKILLS = {
  Design: ['Prototyping', 'User Research', 'Usability Testing', 'Visual Design', 'Design Systems'],
  Code: [
    'Frontend Development',
    'Vibe Coding',
    'Data Visualization',
    'Responsive Design',
    'AI-Assisted Prototyping',
  ],
};

// Keys flip one after another, starting from the side the knob turns away from
const flipDelay = (index, side) => {
  const column = index % 4;
  const row = Math.floor(index / 4);
  return `${Math.round(45 * ((side === 'Code' ? column : 3 - column) + row * 1.2))}ms`;
};

// A line on the screen, with one text for each side
function ScreenLine({ as, side, texts, index }) {
  const Tag = as;
  return (
    <Tag className="keypad-line" style={{ '--delay': `${35 * index}ms` }}>
      {SIDES.map((name) => (
        <span key={name} aria-hidden={name !== side} data-shown={name === side}>
          {texts[name]}
        </span>
      ))}
    </Tag>
  );
}

// Desk keypad listing tools on its keys and skills on its screen. The knob switches between
// design and code.
export default function ToolKeypad() {
  const [side, setSide] = useState('Design');
  const [activeKey, setActiveKey] = useState(null);
  const otherSide = side === 'Design' ? 'Code' : 'Design';

  const switchTo = (next) => {
    if (next !== side) playSound('knob');
    setSide(next);
    setActiveKey(null);
  };

  const sideButton = (name) => (
    <button
      type="button"
      aria-label={`${name} tools and skills`}
      aria-pressed={side === name}
      onClick={() => switchTo(name)}
      className="keypad-side"
    >
      <i aria-hidden="true" />
      {name}
    </button>
  );

  return (
    <div>
      <div className="keypad" data-side={side}>
        <div className="keypad-screen">
          <div className="keypad-header">
            <ScreenLine
              as="p"
              side={side}
              texts={{ Design: 'Design skills', Code: 'Code skills' }}
              index={0}
            />
            <b aria-hidden="true">{KEYS[activeKey]?.[side]?.name}</b>
          </div>
          <ul aria-label={`${side} skills`}>
            {SKILLS.Design.map((skill, i) => (
              <ScreenLine
                key={skill}
                as="li"
                side={side}
                texts={{ Design: skill, Code: SKILLS.Code[i] }}
                index={i + 1}
              />
            ))}
          </ul>
        </div>

        <div className="keypad-switch">
          {sideButton('Design')}
          <button
            type="button"
            aria-label={`Switch to ${otherSide.toLowerCase()}`}
            onClick={() => switchTo(otherSide)}
            className="keypad-knob"
          />
          {sideButton('Code')}
        </div>

        <div role="group" aria-label={`${side} tools`} className="keypad-keys">
          {KEYS.map((key, i) => {
            const tool = key[side];
            const showName = () => setActiveKey(i);
            const hideName = () => setActiveKey(null);
            return (
              <button
                key={key.Code.name}
                type="button"
                disabled={!tool}
                aria-label={tool?.name}
                aria-hidden={!tool}
                onClick={showName}
                // Clicks on hover instead
                data-no-click-sound
                onFocus={showName}
                onBlur={hideName}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'mouse') return;
                  playSound('key');
                  showName();
                }}
                // Touch screens can't hover, so a tap makes the sound there
                onPointerUp={(event) => event.pointerType !== 'mouse' && playSound('key')}
                onPointerLeave={(event) => event.pointerType === 'mouse' && hideName()}
                className={`keypad-key ${key.Design ? 'keypad-key-flips' : ''}`}
                style={{
                  '--column': i % 4,
                  '--row': Math.floor(i / 4),
                  '--delay': flipDelay(i, side),
                }}
              >
                {SIDES.map(
                  (name) =>
                    key[name] && (
                      <img
                        key={name}
                        src={key[name].src}
                        alt=""
                        draggable={false}
                        className={name === 'Code' && key.Design ? 'keypad-back' : 'keypad-front'}
                      />
                    ),
                )}
              </button>
            );
          })}
        </div>
      </div>
      <Caption as="h2">Tools + Skills</Caption>
    </div>
  );
}
