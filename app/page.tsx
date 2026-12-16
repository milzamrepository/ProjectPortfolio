import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { resolveProjectsWithLocalImages } from '@/lib/resolveProjectImages';
import { ProjectCard } from '@/components/ProjectCard';
import { ContactSection } from '@/components/ContactSection';

export const dynamic = 'force-dynamic';

const CAPABILITIES = [
  'UI/UX Product Design',
  'Information Architecture & User Flows',
  'Design Systems & Component Libraries',
  'Responsive Web & Mobile Interfaces',
  'Interactive Prototyping',
];

const TOOLS = ['Figma', 'FigJam', 'Adobe XD'];

export default function HomePage() {
  const projects = resolveProjectsWithLocalImages();

  return (
    <>
      {/* Hero Introduction */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 pt-12 pb-12 md:pt-20 md:pb-20 border-b border-light-border-subtle">
        <div className="max-w-3xl flex flex-col gap-6">
          <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
            UI/UX Designer
          </span>
          <h1 className="text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px] font-normal text-light-on-surface text-balance">
            Designing clear, structured interfaces for digital products.
          </h1>
          <p className="text-[18px] leading-[28px] font-normal text-light-on-surface-muted text-pretty max-w-prose">
            I&apos;m Milzam, a UI/UX designer creating intuitive websites and
            digital applications through thoughtful design and seamless user
            experiences.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/work"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                View all work
              </span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-light-border-strong bg-light-surface-elevated text-light-on-surface hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                Get in touch
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Selected Works Grid */}
      <section
        aria-labelledby="selected-works-heading"
        className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-20 border-b border-light-border-subtle"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <h2
              id="selected-works-heading"
              className="text-[26px] leading-[32px] tracking-[-0.3px] md:text-[36px] md:leading-[44px] md:tracking-[-0.5px] font-normal text-light-on-surface"
            >
              Selected Works
            </h2>
            <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted">
              A curated set of mobile application and website projects.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[14px] leading-[20px] tracking-[0.1px] font-medium text-light-on-surface hover:text-light-on-surface-muted transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
          >
            <span>All projects</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              metaText={project.category}
              headingLevel="h3"
              priority={index < 2}
            />
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-20 border-b border-light-border-subtle"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-4">
            <h2
              id="about-heading"
              className="text-[24px] leading-[32px] tracking-[-0.2px] font-medium text-light-on-surface"
            >
              About
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-4 max-w-prose">
            <p className="text-[18px] leading-[28px] font-normal text-light-on-surface text-pretty">
              My approach to UI/UX design is centered around simplicity,
              usability, and visual consistency. I enjoy turning ideas into well
              structured interfaces that help users navigate websites and
              applications with ease.
            </p>
            <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted text-pretty">
              I pay attention to details, from layout and typography to
              interactions, ensuring every element serves a clear purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Skills & Tools */}
      <section
        aria-labelledby="skills-heading"
        className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-20 border-b border-light-border-subtle"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-4">
            <h2
              id="skills-heading"
              className="text-[24px] leading-[32px] tracking-[-0.2px] font-medium text-light-on-surface"
            >
              Skills &amp; Tools
            </h2>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase border-b border-light-border-subtle pb-2">
                Capabilities
              </h3>
              <ul className="flex flex-col gap-2">
                {CAPABILITIES.map((item) => (
                  <li
                    key={item}
                    className="text-[15px] leading-[24px] font-normal text-light-on-surface"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase border-b border-light-border-subtle pb-2">
                Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-light-surface-container text-light-on-surface border border-light-border-subtle text-[12px] leading-[16px] tracking-[0.4px] font-normal whitespace-nowrap"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactSection />
    </>
  );
}
