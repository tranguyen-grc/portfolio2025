import { useEffect } from 'react';
import BackLink from '../components/BackLink';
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
            <BackLink to="/about" page="About" />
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
