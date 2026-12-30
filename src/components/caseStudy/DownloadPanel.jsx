import { Glass } from 'open-glass-ui';
import { ArrowDownToLine } from 'lucide-react';

import Reveal from '../motion/Reveal';

// Closing panel with a download link on tinted glass.
// `tint` should be a dark or saturated color, so the white label stays readable.
export default function DownloadPanel({ title, description, href, label, tint }) {
  return (
    <Reveal
      as="aside"
      aria-labelledby="download-case-study-heading"
      className="flex flex-col items-center gap-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-8 py-12 text-center"
    >
      <div className="max-w-2xl">
        <h2 id="download-case-study-heading" className="mb-3 serif-heading text-black">
          {title}
        </h2>
        <p className="text-rg-sm-normal text-black">{description}</p>
      </div>

      <a
        href={href}
        download
        className="inline-block rounded-full transition-transform duration-300 ease-in-out hover:scale-[1.03]"
      >
        <Glass
          as="span"
          interactive
          look={{ tint, opacity: 1.8, shadow: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3"
        >
          <span className="text-rg-sm-medium text-white">{label}</span>
          <ArrowDownToLine className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
        </Glass>
      </a>
    </Reveal>
  );
}
