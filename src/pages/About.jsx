import { ArrowDownToLine } from 'lucide-react';
import { Glass } from 'open-glass-ui';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnimatedCursor from '../components/AnimatedCursor';
import PhotoStack from '../components/PhotoStack';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';
import RevealTitle from '../components/motion/RevealTitle';

import { useEffect } from 'react';
import ToolMenu from '../components/ToolMenu';
import ToTopButton from '../components/ToTopButton';

export default function About() {
  useEffect(() => {
    document.title = 'Tra Nguyen | About';
  }, []);

  return (
    <RevealPage>
      <main className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-[8rem]">
        <AnimatedCursor />
        <Navbar />

        <section
          className="
          py-[5rem]
          flex flex-col md:flex-row flex-wrap md:flex-nowrap
          items-center md:items-center justify-between gap-10
        "
        >
          {/* Photos come first on mobile */}
          <Reveal className="order-1 md:order-2 w-full md:w-[25rem] flex-shrink-0">
            <PhotoStack />
          </Reveal>

          {/* Text Block (comes second on mobile, left on desktop) */}
          <div className="order-2 md:order-1 w-full md:w-[45rem] text-left">
            <RevealTitle className="serif-title text-black mb-4">Hi, I'm Tra Nguyen.</RevealTitle>
            <Reveal as="p" className="text-rg-sm-normal text-black mb-4">
              I first got into UI/UX design by obsessing over game menus as a kid, noticing how
              interfaces could shape the whole experience. Now, I'm pursuing my Master's in Human -
              Computer Interaction + Design at the University of Washington (building on my
              background in UI/UX Design and Computer Science), aiming to become a designer who
              understands both creative and technical sides of product building.
            </Reveal>
            <Reveal as="p" className="text-rg-sm-normal text-black mb-6">
              In my free time, I enjoy reading webcomics and manga, playing games, and drawing fan
              art of my favorite streamer!
            </Reveal>
            <Reveal>
              <a
                href="/TraNguyenResume.pdf"
                download
                className="group inline-block rounded-[2rem] cursor-pointer w-fit transition-all duration-300 ease-in-out hover:scale-[1.015]"
              >
                <Glass
                  as="span"
                  interactive
                  className="inline-flex items-center gap-2 rounded-[2rem] px-[1.125rem] py-2.5"
                >
                  <span className="text-darkgray transition-opacity duration-200 group-hover:opacity-80">
                    <ArrowDownToLine size={16} />
                  </span>
                  <span className="text-rg-sm-normal text-black">Resume</span>
                </Glass>
              </a>
            </Reveal>
          </div>
        </section>

        {/* Tools and skills */}
        <section className="py-[5rem]">
          <Reveal as="h2" className="serif-heading mb-8 text-black">
            Tools + Skills
          </Reveal>
          <Reveal>
            <ToolMenu />
          </Reveal>
        </section>

        <ToTopButton />

        <Reveal>
          <Footer />
        </Reveal>
      </main>
    </RevealPage>
  );
}
