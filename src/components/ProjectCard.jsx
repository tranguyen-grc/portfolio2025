import { Link } from 'react-router-dom';
import Reveal from './motion/Reveal';

// Below 768px the image is cropped to 20rem tall, so it renders wider than the screen
const SIZES = '(min-width: 768px) 90vw, 600px';

export default function ProjectCard({ to, title, description, image }) {
  return (
    <Link to={to} className="group mb-12 block">
      <Reveal as="h2" className="serif-heading mb-2 text-black">
        {title}
      </Reveal>
      <Reveal as="p" className="text-rg-sm-normal mb-4 text-black">
        {description}
      </Reveal>
      <Reveal className="cursor-pointer overflow-hidden rounded-[2rem]">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={SIZES}
          loading="lazy"
          decoding="async"
          alt={title}
          className="h-[20rem] w-full rounded-[2rem] object-cover transition-transform duration-500 ease-in-out group-hover:scale-105 md:h-[32.5rem]"
        />
      </Reveal>
    </Link>
  );
}
