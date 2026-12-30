import { ArrowUp } from 'lucide-react';
import { Glass } from 'open-glass-ui';

export default function ToTopButton() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-12 right-12 z-50 text-black rounded-full hover:scale-110 transition"
      aria-label="Scroll to top"
    >
      <Glass as="span" interactive className="block rounded-full p-3.5">
        <ArrowUp size={31.5} />
      </Glass>
    </button>
  );
}
