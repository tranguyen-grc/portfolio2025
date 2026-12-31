import { NavLink, Link } from 'react-router-dom';
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { Glass } from 'open-glass-ui';
import { playSound, toggleSound, useSoundOn } from '../sound';
import { toggleTheme, useTheme } from '../theme';

const ICON_BUTTON =
  'flex h-8 w-8 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-[var(--ink)]/10';

export default function Navbar() {
  const isDark = useTheme() === 'dark';
  const Icon = isDark ? Sun : Moon;
  const isSoundOn = useSoundOn();
  const SoundIcon = isSoundOn ? Volume2 : VolumeX;

  return (
    <header className="sticky top-4 z-50 px-2 min-[360px]:px-4 sm:px-12 lg:px-16">
      <Glass
        as="nav"
        className="
          rounded-[2rem]
          flex items-center justify-between flex-shrink-0
          w-full max-w-[51.6875rem]
          px-5 sm:px-[2.125rem] py-1.5 sm:py-[1.125rem]
          mx-auto mt-6
        "
      >
        {/* Logo */}
        <Link
          to="/"
          className="serif-heading text-black transition-transform hover:scale-105 hidden sm:block"
        >
          Tn.
        </Link>

        {/* Nav Links */}
        <div
          className="
    flex items-center gap-4 min-[360px]:gap-6 text-rg-sm-medium text-black whitespace-nowrap
    justify-start sm:justify-end w-full
  "
        >
          {[
            { to: '/', label: 'Work' },
            { to: '/fun', label: 'Fun' },
            { to: '/about', label: 'About' },
          ].map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) =>
                `transition-all duration-200 ease-in-out ${
                  isActive ? 'text-[var(--nav-active)]' : 'hover:text-[var(--ink)] hover:scale-105'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {/* Set into the bar, as far from its end as from its top and bottom */}
          <div className="-mr-3.5 ml-auto flex rounded-full bg-[var(--ink)]/[0.06] p-0.5 shadow-[inset_0_1px_3px_rgb(0_0_0/0.16),0_1px_0_rgb(255_255_255/0.5)] sm:-my-2.5 sm:-mr-5 sm:ml-0 dark:bg-[#000]/25 dark:shadow-[inset_0_1px_3px_rgb(0_0_0/0.5),0_1px_0_rgb(255_255_255/0.07)]">
            <button
              type="button"
              aria-label={`Turn sound effects ${isSoundOn ? 'off' : 'on'}`}
              onClick={toggleSound}
              className={ICON_BUTTON}
            >
              <SoundIcon size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              onClick={() => {
                playSound('theme');
                toggleTheme();
              }}
              className={ICON_BUTTON}
            >
              <Icon size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Glass>
    </header>
  );
}
