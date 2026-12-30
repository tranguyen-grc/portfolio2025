import { GLASS_RADIUS as R } from './styles';

// Around the center of the glass: room for the rim, and for the handle at the bottom right
const NEAR = R + 14;
const FAR = R + 66;
const SIZE = NEAR + FAR;

// Drawn around the point (0, 0), which is the center of the glass. The glass itself is only a
// shine: the wall draws what shows through it. The empty corners let clicks reach the wall.
export default function MagnifyingGlass({ scale }) {
  return (
    <svg
      viewBox={`${-NEAR} ${-NEAR} ${SIZE} ${SIZE}`}
      width={SIZE * scale}
      height={SIZE * scale}
      aria-hidden="true"
      style={{ left: -NEAR * scale, top: -NEAR * scale }}
      className="pointer-events-none absolute max-w-none drop-shadow-[0_6px_8px_rgb(0_0_0/0.28)]"
    >
      <defs>
        <linearGradient id="glass-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0dba6" />
          <stop offset="0.45" stopColor="#b8924e" />
          <stop offset="0.7" stopColor="#dcbd7c" />
          <stop offset="1" stopColor="#8a6a34" />
        </linearGradient>
        <linearGradient id="glass-handle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5d43" />
          <stop offset="0.35" stopColor="#6d4531" />
          <stop offset="1" stopColor="#442a1e" />
        </linearGradient>
        <radialGradient id="glass-shade">
          <stop offset="0.78" stopColor="#1d2410" stopOpacity="0" />
          <stop offset="1" stopColor="#1d2410" stopOpacity="0.28" />
        </radialGradient>
      </defs>

      <g className="pointer-events-auto">
        <g transform="rotate(45)">
          <rect x={R + 5} y="-6" width="18" height="12" fill="url(#glass-rim)" />
          <rect x={R + 20} y="-10" width="62" height="20" rx="9" fill="url(#glass-handle)" />
          <rect x={R + 18} y="-10.5" width="9" height="21" rx="2.5" fill="url(#glass-rim)" />
          <path
            d={`M${R + 34} -5 H${R + 72}`}
            stroke="#fff"
            strokeOpacity="0.25"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <circle r={R} fill="url(#glass-shade)" />
        <circle r={R + 4} fill="none" stroke="url(#glass-rim)" strokeWidth="9" />
        <circle r={R - 0.5} fill="none" stroke="#3b2a10" strokeOpacity="0.45" />
        <circle r={R + 8.5} fill="none" stroke="#3b2a10" strokeOpacity="0.3" />
        <g fill="none" stroke="#fff" strokeLinecap="round" transform={`scale(${R / 84})`}>
          <path d="M-66 -30 A73 73 0 0 1 -30 -66" strokeOpacity="0.75" strokeWidth="5" />
          <path d="M-18 -70 A73 73 0 0 1 -9 -72" strokeOpacity="0.75" strokeWidth="5" />
          <path d="M66 30 A73 73 0 0 1 40 61" strokeOpacity="0.35" strokeWidth="3" />
        </g>
      </g>
    </svg>
  );
}
