import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const PAGE_NAMES = {
  '/': 'Work',
  '/fun': 'Fun',
  '/about': 'About',
  '/gemlato': 'Gemlato',
  '/cnt': 'Chuyện Nhà Tôi',
  '/bespoke': 'Bespoke',
};

// Leads back to the page in the link's `state.from`, or to Work for anyone who came straight here
export default function BackLink() {
  const { state } = useLocation();
  const page = Object.hasOwn(PAGE_NAMES, state?.from ?? '') ? state.from : '/';
  return (
    <Link
      to={page}
      className="text-rg-sm-normal group inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
    >
      <ArrowLeft
        size={16}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
      />
      Back to {PAGE_NAMES[page]}
    </Link>
  );
}
