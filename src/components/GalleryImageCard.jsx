import { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getImage, getImageColor } from '../assets/images';

// Matches the gallery's one, two and three column layouts
const SIZES = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw';

export default function GalleryImageCard({ image, title, tags = [], href }) {
  const [loaded, setLoaded] = useState(false);

  // An image from the cache can finish before React attaches onLoad
  const checkLoaded = useCallback((img) => {
    if (img?.complete) setLoaded(true);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mb-3 break-inside-avoid block w-full cursor-pointer group"
    >
      {/* The image's own color holds its place until it has loaded */}
      <div
        className="relative w-full rounded-[0.75rem] overflow-hidden"
        style={{ backgroundColor: loaded ? undefined : getImageColor(image) }}
      >
        <img
          ref={checkLoaded}
          {...getImage(image)}
          sizes={SIZES}
          alt={title}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`w-full h-auto rounded-[0.75rem] transition-[opacity,transform] duration-500 group-hover:scale-[1.01] motion-reduce:transition-none ${
            loaded ? '' : 'opacity-0'
          }`}
        />

        {/* Top-right arrow */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <ArrowUpRight className="text-white bg-black/50 rounded-full p-1" size={30} />
        </div>

        {/* Bottom overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-sm">
          <p className="font-medium">{title}</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {tags.map((tag, i) => (
              <span key={i} className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
