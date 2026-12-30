import Reveal from '../motion/Reveal';

// Shared frame for every case study visual: gray panel, thin border, optional label and caption.
// Spread getImage() into it for the sources and size. Set `sizes` if it won't fill the column.
// width and height are the image's own pixel size. They reserve its space before it loads, so
// the page doesn't shift while scrolling to a section.
// Pass children to frame something other than a single image, such as a video.
export default function MediaFrame({
  src,
  srcSet,
  sizes = '(min-width: 1024px) 850px, 92vw',
  alt,
  width,
  height,
  label,
  caption,
  priority = false,
  className = '',
  children,
}) {
  return (
    <Reveal
      as="figure"
      className={`flex flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)]/70 bg-[var(--surface)] p-3 ${className}`}
    >
      {label && (
        <p className="text-tiny-normal px-1 pb-3 uppercase tracking-wider text-[var(--label)]">
          {label}
        </p>
      )}
      {children ?? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full rounded-lg"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
        />
      )}
      {caption && <figcaption className="px-1 pb-1 pt-4 text-rg-sm-normal">{caption}</figcaption>}
    </Reveal>
  );
}
