import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

import blackButlerCover from '../../assets/books/black-butler.webp';
import horrorGameCover from '../../assets/books/god-in-a-horror-game.webp';
import heavenCover from '../../assets/books/heaven-officials-blessing.webp';
import BoardPopup from './BoardPopup';
import Caption from './Caption';
import { FramedImage, Tag } from './PopupParts';
import { playSound } from '../../sound';

// Back to front. `focus` is the part of the cover shown in the pop-up. `pile` is how each book rests in the stack, `fan` how it sits when spread out.
const BOOKS = [
  {
    title: 'Black Butler',
    cover: blackButlerCover,
    focus: '50% 22%',
    rating: 4,
    tags: ['Manga', 'Dark fantasy', 'Mystery', 'Historical'],
    synopsis:
      'In Victorian England, young earl Ciel Phantomhive sells his soul to a demon in exchange for revenge. The demon, Sebastian, poses as his impeccable butler while the two investigate crimes in the city’s underworld.',
    pile: 'rotate(-7deg)',
    fan: 'translateX(-68px) rotate(-9deg)',
  },
  {
    title: 'Heaven Official’s Blessing',
    cover: heavenCover,
    focus: '50% 27%',
    rating: 4.7,
    tags: ['Novel', 'Danmei', 'Xianxia', 'Romance'],
    synopsis:
      'Once a beloved crown prince, Xie Lian has become a god for the third time and is now the laughingstock of the heavens. Sent back to the mortal realm, he meets a mysterious young man in red who seems to know a lot about him.',
    pile: 'rotate(5deg)',
    fan: 'translateX(68px) rotate(9deg)',
  },
  {
    title: 'I Became a God in a Horror Game',
    cover: horrorGameCover,
    focus: '50% 55%',
    rating: 4.5,
    tags: ['Novel', 'Danmei', 'Horror', 'Survival game'],
    synopsis:
      'After losing his job, Bai Liu is pulled into a live-streamed horror game full of monsters and players out to kill him. Everyone takes him for an ordinary person, but he has his own way of playing.',
    pile: 'none',
    fan: 'translateY(-7px)',
  },
];

function Rating({ value }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star key={i} size={14} fill="currentColor" strokeWidth={0} className="flex-shrink-0" />
  ));
  return (
    <p className="text-tiny-normal mt-3 flex items-center justify-between border-b border-[var(--popup-line)] pb-3 text-[var(--label)]">
      {/* Filled stars are cut off at the rating, over a row of empty ones */}
      <span aria-hidden="true" className="relative flex text-[var(--star-empty)]">
        {stars}
        <span
          style={{ width: `${(value / 5) * 100}%` }}
          className="absolute inset-y-0 left-0 flex overflow-hidden text-[var(--accent)]"
        >
          {stars}
        </span>
      </span>
      <span>{value}/5</span>
    </p>
  );
}

// Stack of favorite novels and manga. It fans out on hover, and clicking a book opens its details.
export default function BookStack({ boardRef, floating }) {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const fanned = hovered || focused || selected !== null;
  const book = BOOKS.find(({ title }) => title === selected);

  useEffect(() => {
    if (fanned) playSound('books');
  }, [fanned]);

  return (
    <div className="relative flex flex-col items-center">
      <div
        className="relative h-[9.25rem] w-[13.5rem]"
        onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
      >
        {BOOKS.map(({ title, cover, pile, fan }) => (
          <button
            key={title}
            type="button"
            aria-label={title}
            aria-expanded={title === selected}
            onClick={() => setSelected(title === selected ? null : title)}
            style={{
              transform: fanned ? `${title === selected ? 'translateY(-10px) ' : ''}${fan}` : pile,
            }}
            className={`absolute left-1/2 top-2 -ml-11 block h-[7.875rem] w-[5.5rem] cursor-pointer overflow-hidden rounded-[4px_9px_9px_4px] bg-[#3a3a3a] dark:ring-1 dark:ring-[#fff]/15 shadow-[0_8px_18px_rgb(35_35_35/0.24)] transition-transform duration-500 ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:transition-none ${
              title === selected ? 'z-10' : ''
            }`}
          >
            <img src={cover} alt="" draggable={false} className="h-full w-full object-cover" />
            {/* Crease along the spine */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.25),rgb(255_255_255/0.18)_4%,rgb(0_0_0/0.16)_7%,transparent_11%)]"
            />
          </button>
        ))}
      </div>
      <Caption>Novels + manga</Caption>

      <AnimatePresence mode="wait">
        {book && (
          <BoardPopup
            key={book.title}
            boardRef={boardRef}
            floating={floating}
            label={book.title}
            onClose={() => setSelected(null)}
            className="w-[min(17rem,calc(100vw-5rem))]"
          >
            <FramedImage src={book.cover} position={book.focus} className="h-36" />
            <Rating value={book.rating} />
            <h3 className="text-rg-sm-medium mt-3 text-black">{book.title}</h3>
            <p className="text-sm-normal mt-1.5 text-[var(--muted)]">{book.synopsis}</p>
            <ul aria-label="Tags" className="mt-3.5 flex flex-wrap gap-1.5">
              {book.tags.map((tag) => (
                <li key={tag} className="flex">
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          </BoardPopup>
        )}
      </AnimatePresence>
    </div>
  );
}
