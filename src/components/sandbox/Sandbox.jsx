import { useRef, useState } from 'react';
import GuestbookBook from '../guestbook/GuestbookBook';
import BoardItem from './BoardItem';
import BookStack from './BookStack';
import Caption from './Caption';
import GameController from './GameController';
import RecordPlayer from './RecordPlayer';
import ToolKeypad from './ToolKeypad';
import useMediaQuery from './useMediaQuery';
import { playSound } from '../../sound';

// Board of things to play with. From 1280px wide the objects are scattered and draggable;
// below that they sit in a plain grid, where dragging would get in the way of scrolling.
export default function Sandbox() {
  const boardRef = useRef(null);
  const topLayer = useRef(0);
  const [tidyCount, setTidyCount] = useState(0);
  const isBoard = useMediaQuery('(min-width: 80rem)');
  const canHover = useMediaQuery('(hover: hover)');
  const itemProps = { boardRef, draggable: isBoard, tidyCount, topLayer };

  return (
    <div
      ref={boardRef}
      className="relative isolate grid justify-items-center gap-10 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] bg-[radial-gradient(var(--dot)_1px,transparent_1.2px)] bg-[size:22px_22px] px-4 py-7 sm:p-8 md:grid-cols-2 md:items-start xl:block xl:h-[40rem] xl:p-0"
    >
      <BoardItem {...itemProps} className="md:row-span-2 xl:absolute xl:left-[7%] xl:top-24">
        <ToolKeypad />
      </BoardItem>
      <BoardItem {...itemProps} className="xl:absolute xl:left-[40%] xl:top-24">
        <GameController boardRef={boardRef} floating={isBoard} />
      </BoardItem>
      <BoardItem {...itemProps} className="xl:absolute xl:left-[37.25%] xl:top-[24rem]">
        <BookStack boardRef={boardRef} floating={isBoard} />
      </BoardItem>
      {/* Above everything while its song list is out, and until the list has faded away */}
      <BoardItem
        {...itemProps}
        className="transition-[z-index] delay-300 duration-0 has-[[data-list-open]]:z-[1000]! has-[[data-list-open]]:delay-0 md:row-span-2 xl:absolute xl:left-[69.5%] xl:top-20"
      >
        <RecordPlayer boardRef={boardRef} listOnHover={isBoard && canHover} />
      </BoardItem>
      <BoardItem {...itemProps} className="xl:absolute xl:left-[73.5%] xl:top-[24.5rem]">
        <GuestbookBook />
        <Caption>Guestbook</Caption>
      </BoardItem>

      {isBoard && (
        <button
          type="button"
          onClick={() => {
            playSound('tidy');
            setTidyCount((count) => count + 1);
          }}
          className="text-sm-normal absolute bottom-5 left-6 cursor-pointer rounded-full bg-[var(--fill)] px-3 py-1.5 text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)]"
        >
          Tidy up
        </button>
      )}
    </div>
  );
}
