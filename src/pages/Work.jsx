import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';
import { useEffect } from 'react';
import { getImage } from '../assets/images';

export default function Work() {
  useEffect(() => {
    document.title = 'Tra Nguyen | Work';
  }, []);
  return (
    <RevealPage>
      <main className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-[8rem]">
        <Navbar />

        <Hero />

        <section className="py-12 flex flex-col gap-20">
          <ProjectCard
            to="/gemlato"
            title="Structuring Trust for a Local Artisan Brand"
            description="Leading a research-driven redesign for a local artisanal gelato shop."
            image={getImage('gemlato/gemlatoBanner')}
          />
          <ProjectCard
            to="/bespoke"
            title='Designing "Slack" for Property Management'
            description="Creating structured collaboration for luxury property management."
            image={getImage('bespoke')}
          />
          <ProjectCard
            to="/cnt"
            title="Rethinking the Digital Biography"
            description="Iterating with AI to design a more human way of representing people."
            image={getImage('cnt/CNTBanner')}
          />
        </section>

        <Reveal>
          <Footer />
        </Reveal>
      </main>
    </RevealPage>
  );
}
