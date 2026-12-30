import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import Reveal from '../components/motion/Reveal';
import RevealPage from '../components/motion/RevealPage';
import { useEffect } from 'react';

export default function Work() {
  useEffect(() => {
    document.title = 'Tra Nguyen | Work';
  }, []);
  return (
    <RevealPage>
      <main className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-[8rem]">
        <Navbar />

        <Hero />

        <section className="py-12 flex flex-col gap-8">
          <ProjectCard
            to="/gemlato"
            name="Gemlato"
            title="Structuring Trust for a Local Artisan Brand"
            description="Leading a research-driven redesign for a local artisanal gelato shop."
            role="Project Manager, UX Designer"
            duration="Jan 2026 - May 2026"
            image="gemlato/gemlatoHero"
          />
          <ProjectCard
            to="/cnt"
            name="Chuyện Nhà Tôi"
            title="Rethinking the Digital Biography"
            description="Iterating with AI to design a more human way of representing people."
            role="UX Researcher, Product Designer & Frontend Developer"
            duration="Jan 2026 - June 2026"
            image="cnt/CNTBanner"
          />
          <ProjectCard
            to="/bespoke"
            name="Bespoke Home Management"
            title='Designing "Slack" for Property Management'
            description="Creating structured collaboration for luxury property management."
            role="UX Designer (Messaging System)"
            duration="Jan 2025 - March 2025"
            image="bespoke"
          />
        </section>

        <Reveal>
          <Footer />
        </Reveal>
      </main>
    </RevealPage>
  );
}
