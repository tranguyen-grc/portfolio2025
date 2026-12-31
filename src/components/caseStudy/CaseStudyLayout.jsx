import { useEffect } from 'react';

import BackLink from '../BackLink';
import Navbar from '../Navbar';
import Footer from '../Footer';
import ToTopButton from '../ToTopButton';
import MediaFrame from './MediaFrame';
import ProjectDetails from './ProjectDetails';
import Reveal from '../motion/Reveal';
import RevealPage from '../motion/RevealPage';
import RevealTitle from '../motion/RevealTitle';
import SectionMenu from './SectionMenu';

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

  return (
    <RevealPage>
      <Navbar />
      <SectionMenu sections={sections} accentClass={accentClass} />

      <main data-case-study className="mx-auto max-w-[80rem] px-6 sm:px-10 lg:px-[12.625rem]">
        <article aria-labelledby="case-study-title">
          <header className="pb-14 pt-16 md:pt-20">
            {/* On wide screens this link sits above the section menu instead */}
            <Reveal className="mb-6 min-[1200px]:hidden">
              <BackLink to="/" page="Work" />
            </Reveal>

            {breadcrumb && (
              <Reveal as="p" className="mb-8 text-sm-normal text-[var(--label)]">
                {breadcrumb}
              </Reveal>
            )}

            <RevealTitle id="case-study-title" className="mb-3 serif-title text-black">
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
    </RevealPage>
  );
}
