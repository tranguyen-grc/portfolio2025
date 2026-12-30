import { Gem, IceCreamCone, MessageCircleQuestion, Store } from 'lucide-react';

import BeforeAfter from '../components/caseStudy/BeforeAfter';
import CaseSection from '../components/caseStudy/CaseSection';
import CaseStudyLayout from '../components/caseStudy/CaseStudyLayout';
import DownloadPanel from '../components/caseStudy/DownloadPanel';
import IconGrid from '../components/caseStudy/IconGrid';
import InsightList from '../components/caseStudy/InsightList';
import ProcessSteps from '../components/caseStudy/ProcessSteps';
import TagList from '../components/caseStudy/TagList';
import TaskCards from '../components/caseStudy/TaskCards';
import Reveal from '../components/caseStudy/Reveal';
import gemlatoHero from '../assets/gemlato/gemlatoHero.jpg';
import problem1 from '../assets/gemlato/problem1.jpg';
import problem2 from '../assets/gemlato/problem2.jpg';
import problem3 from '../assets/gemlato/problem3.jpg';
import problem4 from '../assets/gemlato/problem4.jpg';
import fix1 from '../assets/gemlato/fix1.jpg';
import fix2 from '../assets/gemlato/fix2.jpg';
import fix3 from '../assets/gemlato/fix3.jpg';
import fix4 from '../assets/gemlato/fix4.jpg';

const accentClass = 'text-gemlato';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'research-methods', label: 'Research methods' },
  { id: 'research-insights', label: 'Insights' },
  { id: 'exploration', label: 'Exploration' },
  { id: 'validation', label: 'Validation' },
  { id: 'reflection', label: 'Reflection' },
];

const projectDetails = [
  { label: 'Client', value: 'Gemlato' },
  { label: 'Role', value: 'Project Manager, UX Designer' },
  { label: 'Team', value: '6 designers' },
  { label: 'Duration', value: 'Jan 2026 - May 2026' },
];

const skills = [
  'Team leadership',
  'User research',
  'Interaction design',
  'Prototyping',
  'UI design',
];

const challengeGoals = [
  {
    icon: Gem,
    text: "Reflect Gemlato's premium brand",
    tileClass: 'bg-[#D1F4F4] text-[#0B8A8F]',
  },
  {
    icon: IceCreamCone,
    text: 'Showcase what makes their gelato unique',
    tileClass: 'bg-[#D4F2E1] text-[#16894F]',
  },
  {
    icon: MessageCircleQuestion,
    text: 'Help customers answer common questions without calling the shop',
    tileClass: 'bg-[#E5DAEE] text-[#7A35B5]',
  },
  {
    icon: Store,
    text: 'Support future online ordering while encouraging in-store visits',
    tileClass: 'bg-[#F6D8EA] text-[#C0267F]',
  },
];

const researchSteps = [
  {
    title: 'Understand',
    methods: [
      { name: 'Stakeholder interviews' },
      {
        name: 'User interviews with target groups',
        tags: ['Students', 'Families', 'Professionals in SLO'],
      },
      { name: 'Competitive analysis' },
    ],
  },
  {
    title: 'Define',
    methods: [
      { name: 'Personas and need statements' },
      { name: 'Journey mapping and storyboards' },
    ],
  },
];

const researchInsights = [
  {
    title: 'Flavor discovery drives decision-making.',
    description:
      "Most customers didn't know what they wanted before arriving. Instead, they relied on visuals, descriptions, and recommendations to narrow their choices.",
  },
  {
    title: 'Trust reduces purchase hesitation.',
    description:
      'Customers looked for ingredient transparency, dietary information, reviews, and evidence of craftsmanship before trying a new dessert shop.',
  },
  {
    title: 'Ice cream is a social experience.',
    description:
      'Users viewed dessert as an activity shared with friends, family, or after dinner.',
  },
];

const ideationMethods = [
  'How Might We questions',
  'Crazy 8s',
  'Storyboards',
  'Information architecture workshops',
];

const taskFlows = [
  {
    title: 'Explore flavors and discover something appealing.',
    description:
      'Browse flavors with guidance from featured flavors, descriptive tags, and customer reviews.',
    tintClass: 'border-[#B5E2E2] bg-[#D1F4F4]/60',
  },
  {
    title: 'Find a flavor with confidence.',
    description:
      'Pick with guidance from featured flavors, descriptive tags, and customer reviews.',
    tintClass: 'border-[#B9E0CA] bg-[#D4F2E1]/60',
  },
  {
    title: 'Make an informed gelato choice that fits your needs.',
    description:
      'Understand what allergens are in each ingredient and see if it fits your dietary needs.',
    tintClass: 'border-[#D2C2E0] bg-[#E5DAEE]/60',
  },
  {
    title: "Learn Gemlato's story and values.",
    description: "Understand Gemlato's story and what sets them apart from other gelato shops.",
    tintClass: 'border-[#E8BFD8] bg-[#F6D8EA]/60',
  },
];

const iterations = [
  {
    before: {
      src: problem1,
      alt: 'Low-fidelity flavors shop page',
      caption: 'Users confused the flavors shop pages.',
      width: 506,
      height: 342,
    },
    after: {
      src: fix1,
      alt: 'Updated navigation label to Order Online',
      caption: 'Renaming Shop to Order Online',
      width: 506,
      height: 342,
    },
  },
  {
    before: {
      src: problem2,
      alt: 'Button state prototype',
      caption: 'Some button states were hard to decipher.',
      width: 506,
      height: 342,
    },
    after: {
      src: fix4,
      alt: 'Expanded disabled button state colors',
      caption: 'Expanding our design system colors to better communicate disabled states',
      width: 506,
      height: 342,
    },
  },
  {
    before: {
      src: problem3,
      alt: 'Flavor menu page',
      caption: 'Users had difficulty finding a specific flavor in the menu.',
      width: 506,
      height: 342,
    },
    after: {
      src: fix3,
      alt: 'Alphabetized flavor grid',
      caption: "Sorting the flavors alphabetically to match users' mental model",
      width: 506,
      height: 342,
    },
  },
  {
    before: {
      src: problem4,
      alt: 'Inconsistent flavor icons',
      caption: 'Some users were confused about inconsistent icons.',
      width: 506,
      height: 342,
    },
    after: {
      src: fix2,
      alt: 'Standardized flavor and allergen tags',
      caption:
        'Standardizing flavor and allergen icons, then turning them into tags to minimize confusion',
      width: 506,
      height: 342,
    },
  },
];

export default function Gemlato() {
  return (
    <CaseStudyLayout
      documentTitle="Tra Nguyen | Gemlato"
      sections={sections}
      accentClass={accentClass}
      breadcrumb="Gemlato / Website redesign"
      title="Structuring Trust for a Local Artisan Brand"
      subtitle="Leading a research-driven redesign for a local artisanal gelato shop."
      details={projectDetails}
      skills={skills}
      hero={{ src: gemlatoHero, alt: 'Gemlato web app mockup', width: 1920, height: 1080 }}
    >
      <CaseSection id="overview" title="Overview" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            Gemlato is an artisanal gelato shop in downtown San Luis Obispo known for its
            handcrafted recipes and premium ingredients. While the in-store experience felt
            sophisticated and memorable, its website was a temporary placeholder that failed to
            communicate the brand's identity or support customers' decision-making.
          </Reveal>
          <Reveal as="p">
            As the project manager, I led a multidisciplinary design team, coordinated client
            communication, facilitated critiques, and mentored teammates throughout the UX process.
            Alongside leadership responsibilities, I contributed directly to research, interaction
            design, prototyping, and UI design.
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection id="challenge" title="The Challenge" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            The client wanted more than a visual refresh. They needed a website that would:
          </Reveal>

          <IconGrid items={challengeGoals} />

          <Reveal as="p">
            Our goal became designing a digital experience that inspired confidence before customers
            ever walked through the door.
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection id="research-methods" title="Research Methods" accentClass={accentClass}>
        <div className="flex flex-col gap-6">
          <Reveal as="p">
            We first sought to understand how people decide where to get dessert.
          </Reveal>

          <ProcessSteps steps={researchSteps} />
        </div>
      </CaseSection>

      <CaseSection id="research-insights" title="Research Insights" accentClass={accentClass}>
        <Reveal as="p">Our research revealed three recurring themes.</Reveal>

        <InsightList insights={researchInsights} />
      </CaseSection>

      <CaseSection id="exploration" title="Design Exploration" accentClass={accentClass}>
        <div className="flex flex-col gap-4">
          <Reveal as="p">
            To translate research into design decisions, I led collaborative ideation sessions
            using:
          </Reveal>

          <Reveal>
            <TagList tags={ideationMethods} />
          </Reveal>

          <Reveal as="p">
            We created a list of tasks that informed our user flows. This approach ensured that
            every feature addressed a validated user need derived from our research findings,
            instead of assumptions.
          </Reveal>

          <TaskCards tasks={taskFlows} />
        </div>
      </CaseSection>

      <CaseSection id="validation" title="Iteration & Validation" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            We tested interactive prototypes through moderated usability testing following the tasks
            we defined and heuristic evaluations, which uncovered several consistent pain points.
          </Reveal>

          <Reveal as="p">
            Using these findings, we iterated on both the interface and information architecture.
          </Reveal>
        </div>

        <BeforeAfter pairs={iterations} accentClass={accentClass} />
      </CaseSection>

      <CaseSection id="reflection" title="Reflection" accentClass={accentClass}>
        <Reveal as="p">
          Leading this project reinforced the importance of combining leadership with evidence-based
          design. Managing the project meant aligning client goals, mentoring teammates, and guiding
          design decisions across multiple iterations. By grounding every major decision in research
          and usability testing, we transformed a placeholder website into a customer experience
          that better supports both user needs and business goals.
        </Reveal>
      </CaseSection>

      <DownloadPanel
        title="Want to see the complete design process?"
        description="This case study highlights my individual contributions. Download the full team case study to explore our complete research process, design decisions, and final deliverables."
        href="/GemlatoCaseStudy.pdf"
        label="Download Full Team Case Study"
        tint="#C0379D"
      />
    </CaseStudyLayout>
  );
}
