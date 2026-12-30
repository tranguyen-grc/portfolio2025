import { ArrowUpRight, BadgeCheck } from 'lucide-react';

import yozuAvatar from '../../assets/streamers/yozu.webp';

// Small stream window linking to a favorite streamer's channel
export default function StreamWindow() {
  return (
    <a
      href="https://www.twitch.tv/yozu"
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      className="group block w-[11.75rem] overflow-hidden rounded-2xl bg-[var(--window)] shadow-[0_10px_22px_rgb(35_35_35/0.14)]"
    >
      <span aria-hidden="true" className="flex gap-[5px] bg-[var(--fill)] px-3 py-2">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2 w-2 rounded-full bg-[var(--window-dot)]" />
        ))}
      </span>
      <span className="flex h-[4.75rem] items-center gap-3 bg-[#0e0e10] px-4">
        <img
          src={yozuAvatar}
          alt=""
          draggable={false}
          className="h-12 w-12 flex-shrink-0 rounded-full"
        />
        <span className="text-rg-sm-medium text-[#efeff1]">Yozu</span>
        <BadgeCheck
          size={17}
          fill="#a970ff"
          color="#0e0e10"
          aria-hidden="true"
          className="-ml-1.5"
        />
      </span>
      <span className="text-sm-normal flex items-center gap-1 px-3 py-2 text-black group-hover:underline">
        twitch.tv/yozu
        <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </a>
  );
}
