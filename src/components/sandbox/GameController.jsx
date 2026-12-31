import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Angry, Flame, Heart } from 'lucide-react';

import leagueCover from '../../assets/games/league-of-legends.webp';
import sekiroCover from '../../assets/games/sekiro.webp';
import silverPalaceCover from '../../assets/games/silver-palace.webp';
import BoardPopup from './BoardPopup';
import Caption from './Caption';
import ControllerArt from './ControllerArt';
import { FramedImage, Tag } from './PopupParts';

const GAMES = [
  { title: 'League of Legends', cover: leagueCover, tag: 'Addicted', icon: Flame },
  { title: 'Silver Palace', cover: silverPalaceCover, tag: 'Obsessed', icon: Heart },
  { title: 'Sekiro', cover: sekiroCover, tag: 'Rage quitting', icon: Angry },
];

// Game controller that brings up favorite games when clicked
export default function GameController({ boardRef, floating }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        aria-label="Favorite games"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="block cursor-pointer rounded-[3rem] transition-transform duration-200 ease-out active:scale-[0.97] motion-safe:hover:-rotate-3"
      >
        <ControllerArt className="block w-[11.5rem] xl:w-[10rem] drop-shadow-[0_10px_10px_rgb(35_35_35/0.16)]" />
      </button>
      <Caption>Games</Caption>

      <AnimatePresence>
        {open && (
          <BoardPopup
            boardRef={boardRef}
            floating={floating}
            label="Favorite games"
            onClose={() => setOpen(false)}
            className="w-[min(17rem,calc(100vw-5rem))] xl:w-[27rem]"
          >
            <ul className="flex flex-col gap-3 xl:grid xl:grid-cols-3">
              {GAMES.map(({ title, cover, tag, icon }) => (
                <li key={title} className="flex items-center gap-3.5 xl:block">
                  <div className="w-[4.5rem] flex-shrink-0 xl:w-auto">
                    <FramedImage src={cover} position="top" className="aspect-[4/5]" />
                  </div>
                  <div className="xl:mt-3">
                    <h3 className="text-[0.8125rem] font-medium leading-5 text-black [font-family:'General_Sans',sans-serif]">
                      {title}
                    </h3>
                    <p className="mt-1.5">
                      <Tag icon={icon}>{tag}</Tag>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </BoardPopup>
        )}
      </AnimatePresence>
    </div>
  );
}
