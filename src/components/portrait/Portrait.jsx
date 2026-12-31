import { useEffect, useRef, useState } from 'react';
import portraitFile from '../../assets/portraitColor2.svg';
import animatePortrait from './animatePortrait';

// Leaves out the empty border around the drawing
const CROP = '6 29 988 988';
const still = `${portraitFile}#svgView(viewBox(${CROP.replaceAll(' ', ',')}))`;

async function loadDrawing(signal) {
  const response = await fetch(portraitFile, { signal });
  if (!response.ok) throw new Error(`Portrait failed to load: ${response.status}`);
  const page = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  const svg = document.importNode(page.documentElement, true);
  svg.setAttribute('viewBox', CROP);
  svg.setAttribute('class', 'absolute inset-0 h-full w-full overflow-visible');
  // The hair has pictures in it, which would otherwise pop in late
  await Promise.all(
    [...svg.querySelectorAll('image')].map((el) => {
      const picture = new Image();
      picture.src = el.getAttribute('href') ?? el.getAttribute('xlink:href');
      return picture.decode();
    }),
  );
  return svg;
}

// The drawing as a still image, replaced by its animated version once that has loaded
export default function Portrait({ playing }) {
  const ref = useRef(null);
  const animation = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = ref.current;
    const loading = new AbortController();
    let svg;
    let timer;
    loadDrawing(loading.signal)
      .then((drawing) => {
        if (loading.signal.aborted) return;
        svg = drawing;
        container.append(svg);
        // Gives it time to appear before the still image underneath goes away
        timer = setTimeout(() => {
          animation.current = animatePortrait(svg, container.closest('section') ?? container);
          setIsReady(true);
        }, 150);
      })
      .catch(() => {
        // The still image stays
      });
    return () => {
      loading.abort();
      clearTimeout(timer);
      animation.current?.stop();
      animation.current = null;
      svg?.remove();
      setIsReady(false);
    };
  }, []);

  useEffect(() => {
    if (isReady) animation.current?.setPlaying(playing);
  }, [isReady, playing]);

  return (
    <div ref={ref} role="img" aria-label="Tra Nguyen" className="relative z-[2] w-full">
      <img src={still} alt="" className={`block w-full ${isReady ? 'invisible' : ''}`} />
    </div>
  );
}
