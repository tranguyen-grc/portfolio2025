// The magnifying glass's size on larger screens, and how much it enlarges
export const GLASS_RADIUS = 84;
export const GLASS_ZOOM = 1.2;

const BASE =
  'text-sm-medium inline-flex cursor-pointer items-center rounded-full px-4 py-2 transition-[background-color,opacity] duration-200 disabled:cursor-default disabled:opacity-40';

export const PILL = `${BASE} text-black bg-[var(--fill)] hover:bg-[var(--fill-hover)]`;
export const PILL_DARK = `${BASE} bg-[var(--ink)] text-[var(--on-ink)] enabled:hover:opacity-85`;
