import { NavLink, Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { Glass } from 'open-glass-ui';
import { toggleTheme, useTheme } from '../theme';

export default function Navbar() {
  const isDark = useTheme() === 'dark';
  const Icon = isDark ? Sun : Moon;

  return (
    <header className="sticky top-4 z-50 px-8 sm:px-12 lg:px-16">
      <Glass
        as="nav"
        className="
          rounded-[2rem]
          flex items-center justify-between flex-shrink-0
          w-full max-w-[51.6875rem]
          px-[2.125rem] py-[0.625rem] sm:py-[1.125rem]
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
    flex items-center gap-6 text-rg-sm-medium text-black whitespace-nowrap
    justify-center sm:justify-end w-full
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
          <button
            type="button"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            onClick={toggleTheme}
            className="-my-2 -mr-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-[var(--ink)]/10"
          >
            <Icon size={18} aria-hidden="true" />
          </button>
        </div>
      </Glass>
    </header>
  );
}
