import { Link } from 'react-router-dom';
import Reveal from './motion/Reveal';
import { getImage, getImageColor } from '../assets/images';
import { playSound } from '../sound';

const SIZES = '(min-width: 1600px) 780px, (min-width: 1024px) 50vw, 90vw';

// Panel linking to a case study: text on the left, image on the right.
// Below 1024px the image sits above the text. `image` is a name from assets/images.
export default function ProjectCard({ to, name, title, description, role, duration, image }) {
  return (
    <Link
      to={to}
      onClick={() => playSound('caseStudy')}
      className="block rounded-[2rem] transition-transform duration-500 ease-out motion-safe:hover:scale-[1.02]"
    >
      <Reveal className="grid gap-6 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <div className="order-2 flex flex-col px-2 pb-2 lg:order-1 lg:py-4 lg:pl-4 lg:pr-0">
          <p className="text-rg-sm-normal mb-3 text-[var(--muted)]">{name}</p>
          <h2 className="serif-heading mb-2 text-balance text-black">{title}</h2>
          <p className="text-rg-sm-normal text-black">{description}</p>

          <div className="text-sm-normal mt-6 text-[var(--muted)] lg:mt-auto lg:pt-6">
            <p>{role}</p>
            <p>{duration}</p>
          </div>
        </div>

        <img
          {...getImage(image)}
          sizes={SIZES}
          loading="lazy"
          decoding="async"
          alt=""
          style={{ backgroundColor: getImageColor(image) }}
          className="order-1 aspect-[8/5] h-auto w-full rounded-[1.25rem] object-cover lg:order-2"
        />
      </Reveal>
    </Link>
  );
}
