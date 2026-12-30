import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Guestbook from '../components/guestbook/Guestbook';
import Navbar from '../components/Navbar';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';
import RevealTitle from '../components/motion/RevealTitle';
import ToTopButton from '../components/ToTopButton';

export default function GuestbookPage() {
  useEffect(() => {
    document.title = 'Tra Nguyen | Guestbook';
  }, []);

  return (
    <RevealPage>
      <main className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-[8rem]">
        <Navbar />
        <section className="pt-[4rem]">
          <Reveal className="mb-6">
            <Link
              to="/about"
              className="text-rg-sm-normal group inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <ArrowLeft
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
              />
              Back to About
            </Link>
          </Reveal>
          <RevealTitle className="serif-title text-black mb-3">Guestbook</RevealTitle>
          <Reveal>
            <Guestbook full />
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
