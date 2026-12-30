import Reveal from '../motion/Reveal';

// Tinted card for a single line of larger text, such as a quote or a guiding question
export default function TintCard({ as = 'p', tintClass, children }) {
  return (
    <Reveal
      as={as}
      className={`flex items-center text-balance rounded-2xl border p-6 text-lg-rg-normal text-black ${tintClass}`}
    >
      {children}
    </Reveal>
  );
}
