import CaseSection from '../components/caseStudy/CaseSection';
import CaseStudyLayout from '../components/caseStudy/CaseStudyLayout';
import DownloadPanel from '../components/caseStudy/DownloadPanel';
import FeatureCards from '../components/caseStudy/FeatureCards';
import InsightList from '../components/caseStudy/InsightList';
import TintCard from '../components/caseStudy/TintCard';
import Reveal from '../components/caseStudy/Reveal';
import cntHero from '../assets/cnt/CNTBanner.png';
import cnt1 from '../assets/cnt/CNT1.jpg';
import cnt2 from '../assets/cnt/CNT2.jpg';
import cnt3 from '../assets/cnt/CNT3.jpg';
import cnt4 from '../assets/cnt/CNT4.jpg';

const accentClass = 'text-cnt';

const tints = {
  cream: 'border-[#E9DDB9] bg-[#F8F3E4]',
  pink: 'border-[#EBC9C7] bg-[#F6E1E0]/80',
  taupe: 'border-[#C9C1B1] bg-[#D7D1C5]/60',
  sage: 'border-[#CDD3B4] bg-[#E4E8D5]/80',
};

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'research-insights', label: 'Insights' },
  { id: 'exploration', label: 'Exploration' },
  { id: 'reflection', label: 'Reflection' },
];

const projectDetails = [
  { label: 'Project', value: 'Chuyện Nhà Tôi' },
  { label: 'Role', value: 'UX Researcher, Product Designer & Frontend Developer' },
  { label: 'Team', value: ['Project Manager: Tuan Dinh', 'Designer: Tra Nguyen'] },
  { label: 'Duration', value: 'Jan 2026 - June 2026' },
];

const skills = [
  'User research',
  'Product design',
  'Information architecture',
  'AI-assisted prototyping',
  'Frontend development',
];

const challengeQuotes = [
  {
    text: '"He always woke up before sunrise to make coffee."',
    tintClass: tints.cream,
  },
  {
    text: '"Everyone remembers her differently."',
    tintClass: tints.pink,
  },
  {
    text: '"She was strict with us, but incredibly generous to strangers."',
    tintClass: tints.taupe,
  },
];

const researchInsights = [
  {
    title: 'People remember in fragments.',
    description: (
      <p>
        Memories surfaced as anecdotes, habits, quotes, photographs, and sensory moments. These
        fragments collectively revealed personality.
      </p>
    ),
  },
  {
    title: 'Identity is multi-perspectival.',
    description: (
      <p>
        Different family members remembered the same person differently. Rather than treating these
        differences as inconsistencies, participants viewed them as complementary perspectives that
        together formed a fuller picture.
      </p>
    ),
  },
  {
    title: 'Ordinary routines reveal character.',
    description: (
      <>
        <p>Participants repeatedly recalled everyday rituals before major milestones:</p>

        <ul className="list-disc py-3 pl-6">
          <li>morning routines</li>
          <li>favorite music</li>
          <li>recurring sayings</li>
          <li>daily habits</li>
        </ul>

        <p>These details made someone feel present and recognizable.</p>
      </>
    ),
  },
];

const features = [
  {
    title: 'Fragments',
    description:
      'A gallery of memories, quotes, voice recordings, photographs, and anecdotes that encourages contribution without requiring complete narratives.',
    image: cnt1,
    width: 506,
    height: 492,
    tintClass: tints.cream,
  },
  {
    title: 'Identity Through Relationships',
    description:
      'Patterns across memories reveal how someone existed within their family. Identity becomes something that emerges collectively rather than individually.',
    image: cnt2,
    width: 506,
    height: 492,
    tintClass: tints.pink,
  },
  {
    title: 'A Day in Their Life',
    description:
      'An experience that reconstructs a typical day from many small memories, answering questions like: “What did mornings look like?” “What routines defined them?”',
    image: cnt3,
    width: 506,
    height: 492,
    tintClass: tints.taupe,
  },
  {
    title: 'Contradictions',
    description:
      'People are rarely remembered consistently. Rather than resolving contradictions, the design presents them as evidence of a multifaceted identity.',
    image: cnt4,
    width: 506,
    height: 492,
    tintClass: tints.sage,
  },
];

export default function CNT() {
  return (
    <CaseStudyLayout
      documentTitle="Tra Nguyen | Chuyện Nhà Tôi"
      sections={sections}
      accentClass={accentClass}
      breadcrumb="Chuyện Nhà Tôi / Family storytelling platform"
      title="Rethinking the Digital Biography"
      subtitle="Iterating with AI to design a more human way of representing people."
      details={projectDetails}
      skills={skills}
      hero={{ src: cntHero, alt: 'Chuyen Nha Toi web app mockup', width: 1280, height: 800 }}
    >
      <CaseSection id="overview" title="Overview" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            Chuyện Nhà Tôi is a family storytelling platform designed to help families preserve,
            explore, and make meaning from memories across generations.
          </Reveal>
          <Reveal as="p">
            Over six months, I designed the product from the ground up, from conducting research and
            defining the product vision to designing the information architecture, interaction
            patterns, and developing the first working MVP.
          </Reveal>
          <Reveal as="p">
            A key part of my workflow was using Claude Design as a rapid prototyping partner. Due to
            the limited timeline, I explored dozens of interaction ideas directly in code. This
            allowed me to quickly test different ways memories, relationships, and narratives could
            be represented, evaluate what felt intuitive and emotionally resonant, and iterate
            before investing in implementation.
          </Reveal>
          <Reveal as="p">
            The final product spans the entire family storytelling journey, from onboarding and
            family trees to memory capture, relationship mapping, and collaborative storytelling.
            This case study focuses on one interaction that became central to the experience:
          </Reveal>
          <TintCard tintClass={tints.cream}>
            How might we design a profile that helps users get to know a family member as a person?
          </TintCard>
        </div>
      </CaseSection>

      <CaseSection id="challenge" title="The Challenge" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            Existing genealogy platforms represent people through objective facts: names, dates,
            relationships, and historical records. These systems are excellent at documenting
            ancestry, but they rarely communicate personality. During user interviews, participants
            almost never introduced relatives chronologically.
          </Reveal>
          <Reveal as="p">Instead, they remembered them through fragments:</Reveal>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {challengeQuotes.map(({ text, tintClass }) => (
              <TintCard key={text} as="li" tintClass={tintClass}>
                {text}
              </TintCard>
            ))}
          </ul>
          <Reveal as="p">
            These small moments communicated personality far more effectively than chronological
            timelines ever could.
          </Reveal>
          <TintCard tintClass={tints.pink}>
            How might we design a digital profile that captures the feeling of knowing someone?
          </TintCard>
        </div>
      </CaseSection>

      <CaseSection id="research-insights" title="Research Insights" accentClass={accentClass}>
        <Reveal as="p">Through interviews and affinity mapping, three themes emerged:</Reveal>

        <InsightList insights={researchInsights} />
      </CaseSection>

      <CaseSection id="exploration" title="Rapid Design Exploration" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            I used Claude Design to rapidly prototype dozens of interaction concepts. Working in
            code allowed me to explore ideas much faster than static mockups and immediately run
            user tests. I experimented with timeline-based biographies, narrative cards,
            relationship-centered layouts, expandable memory galleries, and conversational
            storytelling interfaces.
          </Reveal>
          <Reveal as="p">
            I found that the strongest concepts embraced the fragmented and subjective nature of
            memory. Those explorations ultimately evolved into a modular profile built around
            multiple lenses into a person's identity.
          </Reveal>
        </div>

        <FeatureCards features={features} />
      </CaseSection>

      <CaseSection id="reflection" title="Reflection" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            Although this is only one component of the broader Chuyện Nhà Tôi platform, it became
            one of the project's defining interaction patterns.
          </Reveal>
          <Reveal as="p">
            Throughout the six-month project, rapid prototyping with Claude Design allowed me to
            explore a wide range of interaction patterns before converging on the first MVP.
            Combining AI-assisted prototyping with user research enabled faster exploration while
            keeping design decisions grounded in real human stories.
          </Reveal>
          <Reveal as="p">
            This project reinforced my belief that meaningful UX is not always about helping users
            find information more efficiently. Sometimes, the challenge is designing systems that
            preserve ambiguity, invite interpretation, and help people construct meaning together.
          </Reveal>
        </div>
      </CaseSection>

      <DownloadPanel
        title="Interested in the full Chuyện Nhà Tôi project?"
        description="This case study focuses on one design exploration from Chuyện Nhà Tôi. For a deeper look at the six-month senior capstone (including the research process, design rationale, and final MVP), download the complete project paper."
        href="/CNTPaper.pdf"
        label="Download Senior Project Paper"
        tint="#722121"
      />
    </CaseStudyLayout>
  );
}
