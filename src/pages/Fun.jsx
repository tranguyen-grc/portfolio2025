import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GalleryImageCard from '../components/GalleryImageCard';
import ToTopButton from '../components/ToTopButton';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';
import { useEffect } from 'react';

const galleryItems = [
  {
    image: 'gallery/holiday',
    title: 'Design Internship @ Stanford ALC',
    tags: ['Graphic Design', 'Animation', 'Illustration'],
    href: 'https://www.behance.net/gallery/215814585/Graphic-Design-at-Stanford-Asian-Liver-Center',
  },
  {
    image: 'gallery/2023port',
    title: '2023 Design Portfolio',
    tags: ['Graphic Design', 'Illustration'],
    href: 'https://www.behance.net/gallery/192705537/Adobe-Exploration',
  },
  {
    image: 'gallery/cards',
    title: 'Playing Cards',
    tags: ['Graphic Design', 'Illustration'],
    href: 'https://www.behance.net/gallery/192706509/Playing-Cards',
  },
  {
    image: 'gallery/portrait',
    title: 'Self Portrait',
    tags: ['Graphic Design', 'Illustration'],
    href: 'https://www.behance.net/gallery/186009515/Avatar-Illustration',
  },
  {
    image: 'gallery/ps',
    title: 'Photoshop Texture Exploration',
    tags: ['Illustration'],
    href: 'https://www.behance.net/gallery/186010261/Photoshop-Texture-Exploration',
  },
  {
    image: 'gallery/explorer',
    title: 'Game Event Preview Page: Explorer',
    tags: ['Graphic Design', 'Illustration', 'UI/UX'],
    href: 'https://www.behance.net/gallery/193199141/Game-Event-Preview-Page-Explorer',
  },
  {
    image: 'gallery/poster',
    title: 'Poster Designs',
    tags: ['Graphic Design', 'Illustration'],
    href: 'https://www.behance.net/gallery/192704051/Poster-Designs',
  },
  {
    image: 'gallery/wedding',
    title: 'Wedding Designs',
    tags: ['Graphic Design', 'Illustration'],
    href: 'https://www.behance.net/gallery/200165563/Wedding-Designs',
  },
  {
    image: 'gallery/lux',
    title: 'Illustrations',
    tags: ['Illustration'],
    href: 'https://www.behance.net/gallery/192704837/Illustrations',
  },
  {
    image: 'gallery/mage',
    title: 'Game Event Preview Page: Mage',
    tags: ['Graphic Design', 'Illustration', 'UI/UX'],
    href: 'https://www.behance.net/gallery/193258553/Game-Event-Preview-Page-Mage',
  },
  {
    image: 'gallery/soot',
    title: 'Digital Sticker Designs',
    tags: ['Illustration'],
    href: 'https://www.behance.net/gallery/192704429/Digital-Sticker-Designs',
  },
  {
    image: 'gallery/planner',
    title: 'Spirited Away Planner',
    tags: ['Illustration', 'Graphic Design'],
    href: 'https://www.behance.net/gallery/192704347/Spirited-Away-Planner',
  },
];

export default function Fun() {
  useEffect(() => {
    document.title = 'Tra Nguyen | Fun';
  }, []);

  return (
    <RevealPage hasTitle={false}>
      <main>
        <Navbar />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 px-2 sm:px-4 pt-6">
          {galleryItems.map((item) => (
            <Reveal key={item.href}>
              <GalleryImageCard {...item} />
            </Reveal>
          ))}
        </div>

        <ToTopButton />

        <Reveal className="px-6 sm:px-10 lg:px-[12.625rem]">
          <Footer />
        </Reveal>
      </main>
    </RevealPage>
  );
}
