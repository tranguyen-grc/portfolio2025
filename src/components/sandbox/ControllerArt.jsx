// Frosted, see-through controller: dark insides and warm lights show softly through the shell
const SHELL =
  'M270 50 C 238 34 196 34 168 54 C 130 80 109 200 109 297 C 109 350 122 393 158 393 C 205 393 222 336 255 305 C 276 286 302 283 370 283 C 438 283 464 286 485 305 C 518 336 535 393 582 393 C 618 393 631 350 631 297 C 631 200 610 80 572 54 C 544 34 502 34 470 50 Z';
const TOUCHPAD =
  'M282 37 H458 Q472 37 470 52 L456 138 Q454 150 441 150 H299 Q286 150 284 138 L270 52 Q268 37 282 37 Z';
// One arm of the d-pad, pointing up from its centre
const D_PAD_ARM = 'M-13 -42 Q-13 -46 -9 -46 H9 Q13 -46 13 -42 V-20 L0 -7 L-13 -20 Z';

export default function ControllerArt({ className }) {
  return (
    <svg viewBox="96 22 548 384" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="pad-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--pad-shell-1)' }} />
          <stop offset="0.5" style={{ stopColor: 'var(--pad-shell-2)' }} />
          <stop offset="1" style={{ stopColor: 'var(--pad-shell-3)' }} />
        </linearGradient>
        <linearGradient id="pad-plastic" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--pad-plastic-1)' }} />
          <stop offset="1" style={{ stopColor: 'var(--pad-plastic-2)' }} />
        </linearGradient>
        <radialGradient id="pad-stick" cx="0.5" cy="0.35" r="0.65">
          <stop offset="0" stopColor="#77767a" />
          <stop offset="1" stopColor="#3f3e41" />
        </radialGradient>
        <filter id="pad-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="pad-rim" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id="pad-clip">
          <path d={SHELL} />
        </clipPath>
      </defs>

      {/* Shoulder buttons */}
      <path
        d="M160 58 Q190 28 250 36 L262 46 L166 66 Z M580 58 Q550 28 490 36 L478 46 L574 66 Z"
        style={{ fill: 'var(--pad-shoulder)' }}
      />

      <path d={SHELL} fill="url(#pad-shell)" />
      <g clipPath="url(#pad-clip)">
        <g filter="url(#pad-blur)">
          <path
            d="M146 175 Q200 140 268 190 Q268 262 226 292 Q196 330 172 350 Q142 330 142 270 Z M594 175 Q540 140 472 190 Q472 262 514 292 Q544 330 568 350 Q598 330 598 270 Z"
            style={{ fill: 'var(--pad-inside)' }}
            opacity="0.7"
          />
          <ellipse
            cx="370"
            cy="185"
            rx="78"
            ry="42"
            style={{ fill: 'var(--pad-core)' }}
            opacity="0.6"
          />
          <ellipse cx="370" cy="200" rx="46" ry="30" fill="#ffab85" opacity="0.85" />
          <ellipse cx="211" cy="140" rx="44" ry="26" fill="#ffc19f" opacity="0.7" />
          <ellipse cx="530" cy="146" rx="44" ry="26" fill="#ffc19f" opacity="0.7" />
          <ellipse cx="370" cy="262" rx="36" ry="14" fill="#c8ef8f" />
        </g>
        {/* Light catching the edge of the shell */}
        <path
          d={SHELL}
          fill="none"
          style={{ stroke: 'var(--pad-rim)' }}
          strokeWidth="14"
          filter="url(#pad-rim)"
        />
      </g>
      <path d={SHELL} fill="none" style={{ stroke: 'var(--pad-edge)' }} strokeWidth="1.5" />

      <path d={TOUCHPAD} fill="url(#pad-plastic)" stroke="#d39a72" strokeWidth="1.5" />

      {/* Centre lights */}
      <path d="M370 151 V240 M320 201 H420" stroke="#fff" strokeWidth="2" opacity="0.9" />
      <circle cx="370" cy="201" r="9" fill="#ffe3d5" stroke="#f08a5d" strokeWidth="3" />
      <rect x="355" y="241" width="30" height="5" rx="2.5" fill="#6cc51d" />

      {/* D-pad */}
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`translate(211 119) rotate(${angle})`}>
          <path d={D_PAD_ARM} fill="url(#pad-plastic)" stroke="#b9683c" strokeWidth="2" />
          <path d="M-6 -29 L0 -38 L6 -29 Z" fill="#f2a51f" />
        </g>
      ))}

      {/* Face buttons */}
      {[
        [530, 86, 'M0 -9 L9 7 H-9 Z'],
        [564, 122, 'M-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0'],
        [530, 158, 'M-7 -7 L7 7 M7 -7 L-7 7'],
        [496, 122, 'M-7.5 -7.5 H7.5 V7.5 H-7.5 Z'],
      ].map(([x, y, symbol]) => (
        <g key={symbol} transform={`translate(${x} ${y})`}>
          <circle r="18" fill="url(#pad-plastic)" stroke="#d8c3b2" strokeWidth="1.5" />
          <path d={symbol} fill="none" stroke="#ffe2cd" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      ))}

      {/* Small buttons */}
      {[248, 490].map((x) => (
        <rect
          key={x}
          x={x - 6}
          y="59"
          width="12"
          height="22"
          rx="6"
          style={{ fill: 'var(--pad-small)' }}
          stroke="#c98a62"
          strokeWidth="1.5"
        />
      ))}

      {/* Thumbsticks */}
      {[284, 456].map((x) => (
        <g key={x}>
          <circle cx={x} cy="205" r="39" fill="#55524f" opacity="0.35" filter="url(#pad-rim)" />
          <circle cx={x} cy="201" r="36" fill="#39383a" />
          <circle cx={x} cy="200" r="27" fill="url(#pad-stick)" />
        </g>
      ))}
    </svg>
  );
}
