import { useRef, useState } from 'react';
import BoardItem from './BoardItem';
import BookStack from './BookStack';
import Caption from './Caption';
import GameController from './GameController';
import RecordPlayer from './RecordPlayer';
import StreamWindow from './StreamWindow';
import ToolDock from './ToolDock';
import useMediaQuery from './useMediaQuery';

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
      <ToolDock />

      <BoardItem {...itemProps} className="xl:absolute xl:left-[16%] xl:top-20">
        <GameController boardRef={boardRef} floating={isBoard} />
      </BoardItem>
      <BoardItem {...itemProps} className="xl:absolute xl:left-[21%] xl:top-[22rem]">
        <BookStack boardRef={boardRef} floating={isBoard} />
      </BoardItem>
      <BoardItem {...itemProps} className="xl:absolute xl:left-[51%] xl:top-20">
        <RecordPlayer boardRef={boardRef} listOnHover={isBoard && canHover} />
      </BoardItem>
      <BoardItem {...itemProps} className="xl:absolute xl:right-[7%] xl:top-[26rem]">
        <StreamWindow />
        <Caption>Favorite streamer</Caption>
      </BoardItem>

      {isBoard && (
        <button
          type="button"
          onClick={() => setTidyCount((count) => count + 1)}
          className="text-sm-normal absolute bottom-5 left-6 cursor-pointer rounded-full bg-[var(--fill)] px-3 py-1.5 text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)]"
        >
          Tidy up
        </button>
      )}
    </div>
  );
}
