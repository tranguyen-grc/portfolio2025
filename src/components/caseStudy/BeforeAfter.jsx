import DrawnArrow from './DrawnArrow';
import FollowUp from './FollowUp';
import Reveal from '../motion/Reveal';

// One panel per change: the problem on the left, an arrow, and its fix on the right.
// On small screens the two stack and the arrow points down. They play in that order too.
export default function BeforeAfter({ pairs, accentClass }) {
  return (
    <ol className="flex flex-col gap-4">
      {pairs.map(({ before, after }) => (
        <Reveal
          as="li"
          amount={0.35}
          key={before.caption}
          className="grid grid-cols-1 gap-x-14 gap-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 md:grid-cols-2"
        >
          <Side {...before} label="Before" labelClass="text-[var(--label)]">
            {/* From md up, this fills the 3.5rem column gap, centered on the images */}
            <div className="hidden text-[var(--label)] md:absolute md:inset-y-0 md:left-full md:flex md:w-14 md:items-center md:justify-center">
              <DrawnArrow size={24} />
            </div>
          </Side>
          <DrawnArrow size={22} className="mx-auto rotate-90 text-[var(--label)] md:hidden" />
          <FollowUp>
            <Side {...after} label="After" labelClass={accentClass} />
          </FollowUp>
        </Reveal>
      ))}
    </ol>
  );
}

function Side({ src, srcSet, alt, width, height, caption, label, labelClass, children }) {
  return (
    <figure>
      <p className={`text-tiny-normal pb-3 uppercase tracking-wider ${labelClass}`}>{label}</p>
      <div className="relative">
        <img
          src={src}
          srcSet={srcSet}
          sizes="(min-width: 768px) 400px, 92vw"
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full rounded-lg"
          loading="lazy"
          decoding="async"
        />
        {children}
      </div>
      <figcaption className="pt-4">{caption}</figcaption>
    </figure>
  );
}
