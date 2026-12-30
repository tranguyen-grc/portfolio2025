import { useEffect, useState } from 'react';

import Navbar from '../Navbar';
import Footer from '../Footer';
import ToTopButton from '../ToTopButton';
import MediaFrame from './MediaFrame';
import ProjectDetails from './ProjectDetails';
import Reveal from './Reveal';
import { holdReveals, RevealReadyContext } from './revealQueue';
import RevealTitle from './RevealTitle';
import SectionMenu from './SectionMenu';

// The title gets this head start, in seconds, before the rest of the page follows
const TITLE_LEAD = 0.35;
// Longest wait for the title font, in milliseconds, before starting without it
const FONT_TIMEOUT = 600;

// Shared shell for every case study: nav, section menu, title block, hero image and footer.
// `breadcrumb` and `skills` are optional. `hero` takes MediaFrame's props.
export default function CaseStudyLayout({
  documentTitle,
  sections,
  accentClass,
  breadcrumb,
  title,
  subtitle,
  details,
  skills,
  hero,
  children,
}) {
  useEffect(() => {
    document.title = documentTitle;
  }, [documentTitle]);

  const [ready, setReady] = useState(false);

  // Start once the title font is in, so the title doesn't change shape mid-animation
  useEffect(() => {
    let cancelled = false;
    Promise.race([
      document.fonts.load('350 2rem Fraunces').catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT)),
    ]).then(() => {
      if (cancelled) return;
      holdReveals(TITLE_LEAD);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <RevealReadyContext.Provider value={ready}>
      <Navbar />
      <SectionMenu sections={sections} accentClass={accentClass} />

      <main data-case-study className="mx-auto max-w-[80rem] px-6 sm:px-10 lg:px-[12.625rem]">
        <article aria-labelledby="case-study-title">
          <header className="pb-14 pt-16 md:pt-20">
            {breadcrumb && (
              <Reveal as="p" className="mb-8 text-sm-normal text-[#6f7168]">
                {breadcrumb}
              </Reveal>
            )}

            <RevealTitle id="case-study-title" className="mb-3 case-title text-black">
              {title}
            </RevealTitle>

            <Reveal as="p" className="mb-16 text-rg-sm-normal text-black">
              {subtitle}
            </Reveal>

            <Reveal>
              <ProjectDetails details={details} skills={skills} />
            </Reveal>
          </header>

          <MediaFrame {...hero} priority />

          <div className="flex flex-col gap-[8rem] pb-10 pt-[8rem]">{children}</div>
        </article>
      </main>

      <ToTopButton />

      <Reveal className="mx-auto max-w-[80rem] px-6 sm:px-10 lg:px-[12.625rem]">
        <Footer />
      </Reveal>
    </RevealReadyContext.Provider>
  );
}
