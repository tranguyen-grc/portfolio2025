import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

// "Back to …" link for the top of pages that aren't in the nav bar
export default function BackLink({ to, page }) {
  return (
    <Link
      to={to}
      className="text-sm-normal group inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
    >
      <ArrowLeft
        size={14}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
      />
      Back to {page}
    </Link>
  );
}
