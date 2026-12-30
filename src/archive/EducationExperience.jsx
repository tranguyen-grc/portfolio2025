import CollapsibleSection from '../components/CollapsibleSection';
import Reveal from '../components/motion/Reveal';

const timelineRowClass =
  'flex flex-col gap-y-2 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-16 lg:gap-x-20 items-start';
const timelineDateClass = 'text-sm-normal text-[#6f7168] md:col-start-1 md:row-start-1';
const timelineContentClass = 'min-w-0 md:col-start-2 md:row-start-1';

// Archived from the About page and not shown on the site. To bring both sections back, render
// <EducationExperience /> above "Tools + Skills" in pages/About.jsx.
export default function EducationExperience() {
  return (
    <>
      {/* Education Section */}
      <CollapsibleSection title="Education">
        <div className="flex flex-col gap-10">
          {/* University */}
          <Reveal className={timelineRowClass}>
            {/* Details first on mobile */}
            <div className={`order-1 md:order-none ${timelineContentClass}`}>
              <p className="text-rg-sm-medium text-black">University of Washington</p>
              <p className="text-rg-sm-normal text-[#5f615a]">
                Masters in Human Computer Interaction and Design
              </p>
            </div>
            {/* Date second on mobile */}
            <div className={`order-2 md:order-none ${timelineDateClass}`}>
              <p>Expected Graduation</p>
              <p>Aug 2027</p>
            </div>
          </Reveal>
          <Reveal className={timelineRowClass}>
            {/* Details first on mobile */}
            <div className={`order-1 md:order-none ${timelineContentClass}`}>
              <p className="text-rg-sm-medium text-black">
                California Polytechnic State University, San Luis Obispo
              </p>
              <p className="text-rg-sm-normal text-[#5f615a]">
                B.S. in Liberal Arts and Engineering Studies: Computer Science & UI/UX
                <br />
                Minor in Computer Science
                <br />
                Awarded Academic Excellence and Summa Cum Laude
              </p>
            </div>
            {/* Date second on mobile */}
            <div className={`order-2 md:order-none ${timelineDateClass}`}>
              <p>Sep 2023 — Jun 2026</p>
            </div>
          </Reveal>
        </div>
      </CollapsibleSection>

      {/* Experience Section */}
      <CollapsibleSection title="Experience">
        <div className="flex flex-col gap-10">
          {/* ASPEN internship */}
          <Reveal className={timelineRowClass}>
            {/* Dates */}
            <div className={`${timelineDateClass}`}>
              <p>Jan 2025 — Present</p>
            </div>
            <div className={timelineContentClass}>
              <p className="text-rg-sm-medium text-black">
                Visual Design Intern{' '}
                <span className="text-rg-sm-italic">
                  @ Advanced Systems for Power Engineering, Inc.
                </span>
              </p>
              <ul className="list-disc text-rg-sm-normal text-[#5f615a] pl-5 mt-2 space-y-1">
                <li>
                  Designed and implemented a tutorial hub for browsing, searching, and watching
                  software training videos, improving access to product documentation and learning
                  resources
                </li>
                <li>
                  Conducted heuristic evaluation of the UX for an upcoming circuit breaker
                  diagramming software, identifying usability improvements and design
                  recommendations
                </li>
                <li>
                  Designed ads for T&D World (~50K readership) and IEEE PES (~30K members)
                  magazines, showcasing ASPEN's flagship products (OneLiner, PowerFlow)
                </li>
                <li>
                  Created brand styling guidelines and design leaflets for international
                  conferences, supporting global outreach (5K engineers)
                </li>
              </ul>
            </div>
          </Reveal>

          {/* iter8 */}
          <Reveal className={timelineRowClass}>
            {/* Dates */}
            <div className={`${timelineDateClass}`}>
              <p>Jan 2026 — May 2026</p>
            </div>
            <div className={timelineContentClass}>
              <p className="text-rg-sm-medium text-black">
                Project Manager <span className="text-rg-sm-italic">@ CalPoly Iter8</span>
              </p>
              <ul className="list-disc text-rg-sm-normal text-[#5f615a] pl-5 mt-2 space-y-1">
                <li>
                  Led a team of 6 designers through the end-to-end UX process, coordinating
                  research, ideation, design critiques, and stakeholder presentations for a local
                  business client
                </li>
                <li>
                  Applied UX research methods including interviews, persona creation, competitive
                  analysis, and usability testing to uncover user needs and validate design
                  decisions
                </li>
                <li>
                  Architected site navigation, user flows, and high-fidelity prototypes that
                  streamlined flavor discovery, online ordering, and dietary preference filtering
                </li>
                <li>
                  Established consistent UI patterns and design standards across the product,
                  improving usability, visual coherence, and development readiness
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Stanford */}
          <Reveal className={timelineRowClass}>
            {/* Dates */}
            <div className={`${timelineDateClass}`}>
              <p>June 2024 — June 2025</p>
            </div>
            <div className={timelineContentClass}>
              <p className="text-rg-sm-medium text-black">
                Graphic Design Intern{' '}
                <span className="text-rg-sm-italic">
                  @ Asian Liver Center at Stanford University
                </span>
              </p>
              <ul className="list-disc text-rg-sm-normal text-[#5f615a] pl-5 mt-2 space-y-1">
                <li>
                  Collaborated with stakeholders across two internship terms (Summer + Academic
                  Year) to align ad designs with marketing objectives and student audience needs
                </li>
                <li>
                  Led the design and prototyping of an AI chat website specific to HepB and liver
                  cancer
                </li>
                <li>Produced 20+ graphics/animations to promote 8 health events</li>
                <li>
                  Maintained the HepB Moms website, ensuring accessibility and consistent outreach
                </li>
              </ul>
            </div>
          </Reveal>

          {/* H4I */}
          <Reveal className={timelineRowClass}>
            {/* Dates */}
            <div className={`${timelineDateClass}`}>
              <p>Oct 2024 — June 2025</p>
            </div>
            <div className={timelineContentClass}>
              <p className="text-rg-sm-medium text-black">
                UI/UX Designer <span className="text-rg-sm-italic">@ Hack4Impact</span>
              </p>
              <ul className="list-disc text-rg-sm-normal text-[#5f615a] pl-5 mt-2 space-y-1">
                <li>
                  Designed a responsive website for the Central Coast Heritage Tree Foundation,
                  featuring distinct admin and volunteer interfaces
                </li>
                <li>Built dashboards and data tables to manage hundreds of records</li>
                <li>Collaborated with a 15-person team (developers, PMs, designers, client)</li>
              </ul>
            </div>
          </Reveal>

          {/* iter8 */}
          <Reveal className={timelineRowClass}>
            {/* Dates */}
            <div className={`${timelineDateClass}`}>
              <p>Oct 2024 — June 2025</p>
            </div>
            <div className={timelineContentClass}>
              <p className="text-rg-sm-medium text-black">
                UI/UX Designer <span className="text-rg-sm-italic">@ CalPoly Iter8</span>
              </p>
              <ul className="list-disc text-rg-sm-normal text-[#5f615a] pl-5 mt-2 space-y-1">
                <li>Conducted 10+ user interviews and competitor analysis of 5+ platforms</li>
                <li>
                  Designed a task-based messaging system modeled after Slack/Discord with servers,
                  channels, and DMs
                </li>
                <li>
                  Ran user interviews and affinity mapping to improve IA and UI in high-fidelity
                  iterations
                </li>
                <li>Ran A/B testing and user flow refinements with a team of 1 PM + 4 designers</li>
              </ul>
            </div>
          </Reveal>

          {/* ASPEN */}
          <Reveal className={timelineRowClass}>
            {/* Dates */}
            <div className={`${timelineDateClass}`}>
              <p>Aug 2024 — Dec 2024</p>
            </div>
            <div className={timelineContentClass}>
              <p className="text-rg-sm-medium text-black">
                Web Project Coordinator{' '}
                <span className="text-rg-sm-italic">
                  @ Advanced Systems for Power Engineering, Inc.
                </span>
              </p>
              <ul className="list-disc text-rg-sm-normal text-[#5f615a] pl-5 mt-2 space-y-1">
                <li>
                  Collaborated with executives and a developer to redesign ASPEN's corporate
                  website, used by 750+ client organizations in 68+ countries
                </li>
                <li>
                  Proposed layouts and user flows to improve usability for global clients in the
                  power engineering sector
                </li>
                <li>
                  Designed website graphics using Adobe Illustrator and Adobe Photoshop to align
                  with ASPEN's branding
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </CollapsibleSection>
    </>
  );
}
