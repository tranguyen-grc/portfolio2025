import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import useSpotify from './useSpotify';
import everyMomentOfYou from '../../assets/songs/every-moment-of-you.jpg';
import neuLucDo from '../../assets/songs/neu-luc-do.jpg';
import pineappleSlice from '../../assets/songs/pineapple-slice.jpg';
import soulsoup from '../../assets/songs/soulsoup.jpg';
import { playSound, setMusicPlaying } from '../../sound';

const SONGS = [
  {
    id: '13U2hhhgeN57hffBCuaUcw',
    title: 'Pineapple Slice',
    artist: 'BAEKHYUN',
    cover: pineappleSlice,
  },
  {
    id: '4opy5i82STNOnjlUi5CgLU',
    title: 'SOULSOUP',
    artist: 'OFFICIAL HIGE DANDISM',
    cover: soulsoup,
  },
  {
    id: '2tY05I4MCH2eKnWTITUspC',
    title: 'Every moment of you',
    artist: 'Sung Si Kyung',
    cover: everyMomentOfYou,
  },
  {
    id: '5ouxRyInSdRBQubu3KTd97',
    title: 'nếu lúc đó',
    artist: 'tlinh, 2Pillz',
    cover: neuLucDo,
  },
];

const SWAP_MS = 230;
// Leaves time to cross the gap between the player and the list
const HIDE_DELAY_MS = 350;
// Width of the list plus its gap
const LIST_WIDTH = 224;

// Record player with two separate controls: the record (or the corner button) plays and pauses,
// and the titles only change the song. With `listOnHover`, the song list slides out beside the
// player while it is hovered or focused; otherwise it is always shown underneath.
export default function RecordPlayer({ boardRef, listOnHover }) {
  const [selected, setSelected] = useState(0);
  // The song on the turntable, which trails `selected` while the record is swapped
  const [loaded, setLoaded] = useState(0);
  const [showList, setShowList] = useState(false);
  const [listOnLeft, setListOnLeft] = useState(false);
  const baseRef = useRef(null);
  const hideTimer = useRef(null);
  const { containerRef, isPlaying, toggle } = useSpotify(SONGS[selected].id);

  const isSwapping = selected !== loaded;
  const song = SONGS[loaded];
  const action = `${isPlaying ? 'Pause' : 'Play'} ${SONGS[selected].title}`;
  const Icon = isPlaying ? Pause : Play;

  useEffect(() => {
    if (selected === loaded) return;
    const timer = setTimeout(() => setLoaded(selected), SWAP_MS);
    return () => clearTimeout(timer);
  }, [selected, loaded]);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  // Sound effects stay out of the way of the song
  useEffect(() => {
    setMusicPlaying(isPlaying);
    return () => setMusicPlaying(false);
  }, [isPlaying]);

  // Open toward whichever side has room, since the player can be dragged
  const pickSide = () => {
    const base = baseRef.current.getBoundingClientRect();
    const board = boardRef.current.getBoundingClientRect();
    setListOnLeft(base.right + LIST_WIDTH > board.right);
  };
  const reveal = () => {
    clearTimeout(hideTimer.current);
    pickSide();
    if (listOnHover && !showList) playSound('popup');
    setShowList(true);
  };
  const hideSoon = () => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowList(false), HIDE_DELAY_MS);
  };
  const hoverProps = { onPointerEnter: reveal, onPointerLeave: hideSoon };

  const hiddenClass = `pointer-events-none opacity-0 ${listOnLeft ? 'translate-x-4' : '-translate-x-4'}`;

  return (
    <div className="w-52 xl:w-[11.25rem]" onFocus={reveal} onBlur={hideSoon}>
      <div
        ref={baseRef}
        data-list-open={(listOnHover && showList) || undefined}
        {...hoverProps}
        onPointerUp={pickSide}
        className="relative h-[13.875rem] xl:h-[12.625rem] rounded-3xl border border-[var(--cabinet-line)] bg-[var(--cabinet)] shadow-[0_14px_30px_rgb(35_35_35/0.14)]"
      >
        <button
          type="button"
          aria-label={action}
          onClick={toggle}
          className={`group absolute left-4 top-3.5 h-[9.375rem] w-[9.375rem] xl:h-[8rem] xl:w-[8rem] cursor-pointer rounded-full bg-[repeating-radial-gradient(#171717_0_2px,#262626_3px_4px)] shadow-[0_8px_18px_rgb(35_35_35/0.35)] transition-[scale,opacity] duration-200 motion-reduce:transition-none ${
            isSwapping ? 'scale-[0.86] opacity-0' : ''
          }`}
        >
          <span
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
            className="absolute inset-0 flex animate-[spin_5s_linear_infinite] items-center justify-center motion-reduce:animate-none"
          >
            <img
              src={song.cover}
              alt=""
              draggable={false}
              className="h-[5.375rem] w-[5.375rem] rounded-full xl:h-[4.625rem] xl:w-[4.625rem]"
            />
            <span className="absolute h-2.5 w-2.5 rounded-full bg-[#f8f6f0]" />
          </span>
          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-[#000]/35 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Icon size={26} fill="currentColor" strokeWidth={1} aria-hidden="true" />
          </span>
        </button>

        {/* Tonearm */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-[11rem] top-[1.625rem] xl:left-[9.5rem] h-0 w-0 transition-[rotate] duration-500 ease-[cubic-bezier(0.3,1.2,0.5,1)] motion-reduce:transition-none ${
            isPlaying && !isSwapping ? 'rotate-[23deg]' : ''
          }`}
        >
          <span className="absolute -left-[10.5px] -top-[10.5px] h-[21px] w-[21px] rounded-full bg-[var(--tonearm)] shadow-[0_0_0_4px_var(--tonearm-base)]" />
          <span className="absolute -left-[2px] top-0 h-[88px] w-[4px] xl:h-[76px] rounded bg-[linear-gradient(#8f8f8c_82%,var(--tonearm-tip)_82%)]" />
        </span>

        <div className="absolute bottom-3 left-4 right-[3.125rem]">
          <p className="text-tiny-normal truncate text-[var(--label)]">{song.artist}</p>
          <p className="truncate text-[0.8125rem] font-medium leading-5 text-black [font-family:'General_Sans',sans-serif]">
            {song.title}
          </p>
        </div>
        <button
          type="button"
          aria-label={action}
          onClick={toggle}
          className="absolute bottom-3 right-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--ink)] text-[var(--on-ink)]"
        >
          <Icon size={13} fill="currentColor" strokeWidth={1} aria-hidden="true" />
        </button>
      </div>

      <div
        role="group"
        aria-label="Choose a song"
        className={`flex flex-col gap-0.5 rounded-[1.25rem] border border-[var(--line)] bg-[var(--raised)] p-1.5 ${
          listOnHover
            ? `absolute top-6 w-[13rem] shadow-[0_16px_34px_rgb(35_35_35/0.14)] transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${listOnLeft ? 'right-full mr-4' : 'left-full ml-4'} ${showList ? '' : hiddenClass}`
            : 'mt-3'
        }`}
        {...hoverProps}
      >
        {SONGS.map(({ id, title, artist }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`w-full cursor-pointer rounded-[0.875rem] px-3 py-2 text-left transition-colors duration-200 ${
              index === selected ? 'bg-[var(--fill)]' : 'hover:bg-[var(--ink)]/5'
            }`}
          >
            <span className="text-sm-normal block truncate text-black">{title}</span>
            <span className="text-tiny-normal block truncate text-[var(--label)]">{artist}</span>
          </button>
        ))}
      </div>

      {/* Spotify's player appears here after the first play */}
      <div className="relative xl:-mx-3.5">
        <div ref={containerRef} className="mt-2.5 overflow-hidden rounded-xl empty:hidden" />
        {/* Lets AnimatedCursor notice the mouse reaching the player */}
        <div data-embed-shield="" className="absolute inset-0" />
      </div>
    </div>
  );
}
