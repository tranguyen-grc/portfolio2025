import { Building2, MessageCircle } from 'lucide-react';

import CaseSection from '../components/caseStudy/CaseSection';
import CaseStudyLayout from '../components/caseStudy/CaseStudyLayout';
import IconGrid from '../components/caseStudy/IconGrid';
import IterationList from '../components/caseStudy/IterationList';
import MediaFrame from '../components/caseStudy/MediaFrame';
import Reveal from '../components/caseStudy/Reveal';
import BespokeHero from '../assets/bespoke.jpg';
import Hifi1 from '../assets/bespoke/hifi1.png';
import Hifi2 from '../assets/bespoke/hifi2.png';
import Hifi3 from '../assets/bespoke/hifi3.png';
import impactEffort from '../assets/bespoke/impactEffort.png';
import Midfi from '../assets/bespoke/midfi.png';
import Slack from '../assets/bespoke/slack.png';
import Messenger from '../assets/bespoke/messenger.png';
import Testing1 from '../assets/bespoke/testing1.png';
import Testing2 from '../assets/bespoke/testing2.png';

const accentClass = 'text-bespoke';

const sections = [
  { id: 'prototype', label: 'Prototype' },
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'research-insights', label: 'Insights' },
  { id: 'exploration', label: 'Exploration' },
  { id: 'validation', label: 'Validation' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
];

const projectDetails = [
  { label: 'Client', value: 'Bespoke Home Management' },
  { label: 'Role', value: 'UX Designer (Messaging System)' },
  { label: 'Team', value: '5 designers' },
  { label: 'Duration', value: 'Jan 2025 - March 2025' },
];

const skills = [
  'Interaction design',
  'User interviews',
  'Competitive analysis',
  'Affinity mapping',
  'Prototyping',
];

const communicationNeeds = [
  {
    icon: Building2,
    text: 'Team discussions needed to stay connected to specific properties and maintenance tasks.',
    tileClass: 'bg-[#CDEDEF] text-[#058993]',
  },
  {
    icon: MessageCircle,
    text: "Employees also needed private conversations for quick check-ins that weren't tied to ongoing projects.",
    tileClass: 'bg-[#EFE6C4] text-[#8A6A0B]',
  },
];

const iterations = [
  {
    title: 'Users expected properties to be the starting point.',
    finding:
      'Participants found it confusing to land directly in the most recent conversation and wanted to choose a property before entering its messages.',
    change:
      'Introduced a dedicated Properties page as the entry point, allowing users to select a property before entering its messaging workspace.',
  },
  {
    title: 'Navigation between properties felt unintuitive.',
    finding:
      'The original back button suggested returning to the previous screen rather than switching between properties.',
    change:
      'Replaced the back button with a hamburger menu that exposes all property workspaces, reinforcing the idea that users are navigating between properties rather than pages.',
  },
  {
    title: 'The hierarchy between properties and conversations was unclear.',
    finding:
      'Some participants had difficulty distinguishing property workspaces from individual message channels.',
    change:
      'Improved the visual hierarchy by exposing property groups more clearly, increasing spacing between channels, and preserving the familiar Property to Channels structure inspired by Slack.',
  },
  {
    title: "Messaging interactions didn't match user expectations.",
    finding:
      'Participants expected their own messages to appear on the right, consistent with common messaging applications.',
    change:
      'Updated message alignment and conversation layouts to match familiar messaging patterns, reducing cognitive load.',
  },
];

const outcomes = [
  {
    src: Hifi1,
    alt: 'High-fidelity mockup showing a direct message being sent',
    caption: 'Sending a direct message',
    width: 2746,
    height: 1018,
  },
  {
    src: Hifi2,
    alt: 'High-fidelity mockup showing a message server conversation for Maluaka',
    caption: 'Reading a message in a message server (Maluaka)',
    width: 1584,
    height: 1016,
  },
  {
    src: Hifi3,
    alt: 'High-fidelity mockup showing message search inside a server',
    caption: 'Searching through a message server',
    width: 2696,
    height: 1008,
  },
];

export default function BespokeApp() {
  return (
    <CaseStudyLayout
      documentTitle="Tra Nguyen | Bespoke App"
      sections={sections}
      accentClass={accentClass}
      breadcrumb="Bespoke / Internal messaging app"
      title={'Designing "Slack" for Property Management'}
      subtitle="Creating structured collaboration for luxury property management"
      details={projectDetails}
      skills={skills}
      hero={{ src: BespokeHero, alt: 'Bespoke App mockup', width: 2500, height: 1667 }}
    >
      <CaseSection id="prototype" title="Preview the prototype!" accentClass={accentClass}>
        <MediaFrame>
          <video
            controls
            preload="metadata"
            aria-label="Bespoke App prototype walkthrough"
            className="aspect-video w-full rounded-lg"
          >
            <source src="/bespokeDemo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </MediaFrame>
      </CaseSection>

      <CaseSection id="overview" title="Overview" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            Bespoke Home Management provides luxury property management services for high-net-worth
            homeowners. As the company expanded, its internal teams struggled to coordinate
            maintenance requests, schedules, and project communication across multiple properties.
          </Reveal>
          <Reveal as="p">
            During this project, our team designed an internal operations platform to streamline
            workflows for Bespoke staff. I owned the design of the messaging system, creating a
            communication experience that kept conversations organized around properties and ongoing
            work.
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection id="challenge" title="The Challenge" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            Bespoke's communication was spread across multiple tools, making it difficult for
            employees to track conversations, verify project history, and collaborate efficiently.
          </Reveal>
          <Reveal as="p">
            Unlike a traditional messaging app, conversations couldn't exist in isolation. Every
            message needed to preserve context, whether it was tied to a maintenance request,
            renovation, vendor, or property.
          </Reveal>
          <Reveal as="p">
            The challenge was designing a messaging system that preserved context across dozens of
            properties, tasks, and team members while remaining familiar and easy to navigate.
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection id="research-insights" title="Research Insights" accentClass={accentClass}>
        <div className="flex flex-col gap-[1.5rem]">
          <Reveal as="p">
            We grounded our design decisions through stakeholder interviews, competitive analysis,
            and feature prioritization. Stakeholder interviews revealed two distinct communication
            needs:
          </Reveal>

          <IconGrid items={communicationNeeds} />
        </div>

        <div className="grid grid-cols-1 items-center gap-x-12 gap-y-6 md:grid-cols-2">
          <Reveal as="p">
            We complemented these findings with competitive analysis of collaboration tools like
            Slack and Messenger, identifying opportunities to combine familiar messaging patterns
            with task-based workflows unique to property management.
          </Reveal>

          <MediaFrame>
            <div className="grid grid-cols-2 gap-3">
              <img
                src={Slack}
                alt="Slack logo"
                width={241}
                height={279}
                className="h-auto w-full rounded-lg"
                loading="lazy"
                decoding="async"
              />
              <img
                src={Messenger}
                alt="Messenger logo"
                width={241}
                height={279}
                className="h-auto w-full rounded-lg"
                loading="lazy"
                decoding="async"
              />
            </div>
          </MediaFrame>
        </div>

        <div className="grid grid-cols-1 items-center gap-x-12 gap-y-6 md:grid-cols-2">
          <MediaFrame
            src={impactEffort}
            alt="Impact vs. effort matrix"
            width={1079}
            height={882}
            className="order-last md:order-none"
          />

          <Reveal as="p">
            To prioritize features, our team used an Impact vs. Effort Matrix, focusing on
            high-value capabilities such as centralized communication, project-specific messaging,
            and search before expanding into lower-priority functionality.
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection id="exploration" title="Design Exploration" accentClass={accentClass}>
        <Reveal as="p">
          Our research revealed that employees already organized their work around properties.
          Rather than designing a traditional messaging app, I restructured communication around
          this existing mental model. Each property became its own workspace, with automatically
          generated channels for maintenance tasks, service requests, and departments. Direct
          messages remained available for conversations that didn't belong to a specific project.
        </Reveal>

        <MediaFrame src={Midfi} alt="Bespoke mid-fidelity mockups" width={2506} height={1222} />

        <Reveal as="p">
          This approach allowed communication to stay organized naturally without requiring users to
          manually create folders or manage conversations.
        </Reveal>
      </CaseSection>

      <CaseSection id="validation" title="Iteration and Validation" accentClass={accentClass}>
        <Reveal as="p">
          With the help of my team, I conducted user interviews with 10 participants experienced in
          collaborative work tools. Using affinity mapping, I identified key insights that informed
          design improvements for the high-fidelity prototype.
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          <MediaFrame src={Testing1} alt="Testing insights part 1" width={765} height={527} />
          <MediaFrame src={Testing2} alt="Testing insights part 2" width={765} height={652} />
          <p className="sr-only">
            Usability testing insight boards that informed messaging system iterations.
          </p>
        </div>

        <IterationList iterations={iterations} accentClass={accentClass} />
      </CaseSection>

      <CaseSection id="outcome" title="Outcome" accentClass={accentClass}>
        <div className="flex flex-col gap-4">
          {outcomes.map((outcome) => (
            <MediaFrame key={outcome.caption} {...outcome} />
          ))}
        </div>
      </CaseSection>

      <CaseSection id="reflection" title="Reflection" accentClass={accentClass}>
        <Reveal as="p">
          Designing this system required balancing familiar interaction patterns with
          domain-specific workflows. By adapting the mental models of tools like Slack to Bespoke's
          operational structure, we created a messaging experience that reduced cognitive load while
          fitting naturally into employees' daily work.
        </Reveal>
      </CaseSection>
    </CaseStudyLayout>
  );
}
