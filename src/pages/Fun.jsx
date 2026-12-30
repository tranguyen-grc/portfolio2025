import { useEffect, useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Glass } from 'open-glass-ui';
import CardRow from '../components/CardRow';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';

// First to last is front to back. `detail` is a second line under the title.
const ART = [
  {
    image: 'art/reading-in-the-woods',
    title: 'Bai Liu and Xie Ta',
    detail: 'I Became a God in a Horror Game',
    alt: 'Two people reading a book together in the woods',
  },
  {
    image: 'art/whale-sky',
    title: 'Yozu Sky',
    alt: 'White-haired figure under a sky of floating whales',
  },
  {
    image: 'art/forest-rest',
    title: 'Yozu Under a Tree',
    alt: 'White-haired figure lying under a tree in a sunlit forest',
  },
  {
    image: 'art/hooded-profile',
    title: 'Sasuke Meme',
    alt: 'Dark-haired figure in a hood against a dark background',
  },
  {
    image: 'art/birthday-balloons',
    title: 'Happy Birthday Yozu',
    alt: 'Birthday piece with a cake, a penguin and orange balloons',
  },
  {
    image: 'art/teal-magic',
    title: 'Dan Heng',
    detail: 'Honkai: Star Rail',
    alt: 'Horned figure holding a glowing teal orb',
  },
  {
    image: 'art/sparkler-penguin',
    title: "New Year's Yozu",
    alt: 'Figure holding a sparkler beside a penguin in a crown',
  },
  {
    image: 'art/gold-tie-portrait',
    title: 'Realistic Yozu',
    alt: 'Painterly portrait of a figure in a gold tie',
  },
  {
    image: 'art/blue-night',
    title: 'Yozu Underwater',
    alt: 'Caped figure and a penguin on a deep blue night',
  },
  {
    image: 'art/seated-study',
    title: 'Yozu Sitting',
    alt: 'White-haired figure seated against a loose brown background',
  },
  {
    image: 'art/purple-stage',
    title: 'Idol Yozu',
    alt: 'Performer with a headset under purple stage lights',
  },
  {
    image: 'art/cosmic',
    title: 'Dark Cosmic Lux',
    alt: 'Purple cosmic figure holding a black hole',
    href: 'https://www.behance.net/gallery/192704837/Illustrations',
  },
  {
    image: 'art/glasses',
    title: 'Erm Ackshually Yozu',
    alt: 'White-haired figure adjusting their glasses and pointing',
  },
  {
    image: 'art/market-stall',
    title: "Yozu Working at the Summoner's Rift Shop",
    alt: 'Figure and a crowned penguin at a warmly lit stall',
  },
  {
    image: 'art/hairpin-portrait',
    title: 'Belle',
    detail: 'Zenless Zone Zero',
    alt: 'Portrait of a figure with a short bob and orange hairpin',
  },
  {
    image: 'art/red-shadow',
    title: 'John Doe',
    detail: 'Zenless Zone Zero',
    alt: 'Dark-haired figure in a grey jacket lit in red',
  },
  {
    image: 'art/snowy-friends',
    title: 'Cupic and Yozu',
    alt: 'Two white-haired friends hugging in the snow',
  },
  {
    image: 'art/blue-jacket-portrait',
    title: 'Wise',
    detail: 'Zenless Zone Zero',
    alt: 'Portrait of a figure in a blue jacket',
  },
  {
    image: 'art/character-card',
    title: 'Yozu in the Wuthering Waves Style',
    alt: 'Character card reading Yozu, The Emperor of Light',
  },
  {
    image: 'art/pastel-close-up',
    title: 'Sketch of Yozu',
    alt: 'Pastel close-up of a figure with yellow eyes',
  },
  {
    image: 'gallery/ps',
    alt: 'Photoshop Texture Exploration',
    title: 'Photoshop Texture Exploration',
    href: 'https://www.behance.net/gallery/186010261/Photoshop-Texture-Exploration',
  },
];

const DESIGN = [
  {
    image: 'gallery/holiday',
    title: 'Design Internship @ Stanford ALC',
    detail: 'Graphic Design, Animation, Illustration',
    href: 'https://www.behance.net/gallery/215814585/Graphic-Design-at-Stanford-Asian-Liver-Center',
  },
  {
    image: 'gallery/cards',
    title: 'Playing Cards',
    detail: 'Graphic Design, Illustration',
    href: 'https://www.behance.net/gallery/192706509/Playing-Cards',
  },
  {
    image: 'gallery/wedding',
    title: 'Wedding Designs',
    detail: 'Graphic Design, Illustration',
    href: 'https://www.behance.net/gallery/200165563/Wedding-Designs',
  },
  {
    image: 'gallery/poster',
    title: 'Poster Designs',
    detail: 'Graphic Design, Illustration',
    href: 'https://www.behance.net/gallery/192704051/Poster-Designs',
  },
  {
    image: 'gallery/planner',
    title: 'Spirited Away Planner',
    detail: 'Illustration, Graphic Design',
    href: 'https://www.behance.net/gallery/192704347/Spirited-Away-Planner',
  },
  {
    image: 'gallery/portrait',
    title: 'Self Portrait',
    detail: 'Graphic Design, Illustration',
    href: 'https://www.behance.net/gallery/186009515/Avatar-Illustration',
  },
].map((project) => ({ ...project, alt: project.title }));

const TABS = [
  { label: 'Art', items: ART },
  { label: 'Design', items: DESIGN },
];

export default function Fun() {
  const [active, setActive] = useState(TABS[0]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Tra Nguyen | Fun';
  }, []);

  return (
    <RevealPage hasTitle={false}>
      <main>
        <Navbar />
        <h1 className="sr-only">Fun</h1>

        <div className="relative z-20 mt-6 flex justify-center">
          <Glass as="div" className="rounded-full p-1.5">
            <div role="group" aria-label="Type of work" className="flex gap-1">
              {TABS.map((tab) => {
                const isActive = tab === active;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(tab)}
                    className={`text-rg-sm-medium relative cursor-pointer rounded-full px-5 py-2 transition-colors duration-300 ${
                      isActive ? 'text-[var(--on-ink)]' : 'text-black'
                    }`}
                  >
                    {isActive && (
                      <Motion.span
                        layoutId="fun-tab"
                        aria-hidden="true"
                        transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[var(--ink)]"
                      />
                    )}
                    <span className="relative">
                      {tab.label}
                      <sup className="ml-1 text-[0.625rem] opacity-70">{tab.items.length}</sup>
                    </span>
                  </button>
                );
              })}
            </div>
          </Glass>
        </div>

        <CardRow key={active.label} items={active.items} />

        <Reveal className="px-6 sm:px-10 lg:px-[12.625rem]">
          <Footer />
        </Reveal>
      </main>
    </RevealPage>
  );
}
