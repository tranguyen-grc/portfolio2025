import manifest from './optimized/manifest.json';

const files = import.meta.glob('./optimized/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

// Group files by image: './optimized/gallery/cards-960.webp' is 'gallery/cards' at 960px wide
const variants = {};
for (const [path, url] of Object.entries(files)) {
  const [, name, width] = path.match(/^\.\/optimized\/(.+)-(\d+)\.webp$/);
  (variants[name] ??= []).push({ url, width: Number(width) });
}

// Everything an <img> needs to load the right size and hold its space.
// `name` is the original's path without its extension, such as 'gallery/cards'.
export function getImage(name) {
  const sizes = variants[name]?.sort((a, b) => a.width - b.width);
  if (!sizes || !manifest[name]) throw new Error(`No optimized image named "${name}"`);

  const { width, height } = manifest[name];
  return {
    src: sizes.at(-1).url,
    srcSet: sizes.map(({ url, width }) => `${url} ${width}w`).join(', '),
    width,
    height,
  };
}

// Fetches an image ahead of time. `sizes` should match the <img> that will show it.
export function preloadImage(name, sizes) {
  const { src, srcSet } = getImage(name);
  const image = new Image();
  image.fetchPriority = 'low';
  image.sizes = sizes;
  image.srcset = srcSet;
  image.src = src;
}

// The image's average color, for a placeholder while it loads
export const getImageColor = (name) => manifest[name].color;
