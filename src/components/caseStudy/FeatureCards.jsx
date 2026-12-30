import Reveal from '../motion/Reveal';

// Tinted cards that pair a screenshot with a title and description
export default function FeatureCards({ features }) {
  return (
    <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {features.map(({ title, description, image, tintClass }) => (
        <Reveal as="li" key={title} className={`rounded-2xl border p-3 ${tintClass}`}>
          {/* The slight zoom crops out white rounded corners baked into the screenshots */}
          <div className="overflow-hidden rounded-lg">
            <img
              src={image.src}
              alt={title}
              width={image.width}
              height={image.height}
              className="h-auto w-full scale-[1.035]"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="flex flex-col gap-3 px-3 pb-3 pt-6">
            <h3 className="text-lg-rg-normal">{title}</h3>
            <p className="text-[var(--muted)]">{description}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
