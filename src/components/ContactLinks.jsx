import linkedin from '../assets/linkedin.svg';
import email from '../assets/email.svg';

const LINKS = [
  {
    label: 'LinkedIn',
    icon: linkedin,
    href: 'https://www.linkedin.com/in/nguyen-tra/',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  { label: 'Email', icon: email, href: 'mailto:chiptra292@gmail.com' },
];

// Icon links, each with a tooltip that shows on hover and keyboard focus.
// The tooltip is hidden from screen readers because the icon's alt text already names the link.
export default function ContactLinks({ className = '', iconClass }) {
  return (
    <div className={`flex items-center ${className}`}>
      {LINKS.map(({ label, icon, ...link }) => (
        <a key={label} {...link} className="group relative">
          <img src={icon} alt={label} className={iconClass} />
          <span
            aria-hidden="true"
            className="text-tiny-normal pointer-events-none absolute left-1/2 top-full z-10 mt-1.5 -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-md bg-[var(--ink)] px-2 py-0.5 text-[var(--on-ink)] opacity-0 transition-[opacity,translate] duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}
