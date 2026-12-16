'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/data/projects';
import { ProjectImage } from './ProjectImage';

interface CaseStudyViewProps {
  project: PortfolioProject;
  nextProject: PortfolioProject;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const hasOddLeadSpan = project.gallery.length % 2 === 1;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % project.gallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, project.gallery.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? project.gallery[lightboxIndex] : null;

  return (
    <>
      {/* Top Contextual Bar */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 pt-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-border-subtle bg-light-surface-elevated text-light-on-surface hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
            Back to work
          </span>
        </Link>

        {/* Project Switcher */}
        <nav
          aria-label="Switch case study"
          className="flex flex-wrap items-center gap-2"
        >
          {PORTFOLIO_PROJECTS.map((item) => {
            const isActive = item.id === project.id;
            return (
              <Link
                key={item.id}
                href={`/projects/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center px-3.5 py-1.5 rounded-full border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-elevated text-light-on-surface border-light-border-subtle hover:border-light-primary'
                }`}
              >
                <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Case Study Article */}
      <article className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        <header className="flex flex-col gap-4 max-w-3xl mb-8">
          <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase tabular-nums">
            {project.category} · {project.year}
          </span>
          <h1 className="text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px] font-normal text-light-on-surface text-balance">
            {project.title}
          </h1>
          <p className="text-[18px] leading-[28px] font-normal text-light-on-surface-muted text-pretty">
            {project.summary}
          </p>
        </header>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-light-border-subtle bg-light-surface-container mb-8">
          <ProjectImage
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            priority
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        </div>

        {/* Metadata Strip */}
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-light-border-subtle mb-12">
          <div className="flex flex-col gap-1">
            <dt className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
              Role
            </dt>
            <dd className="text-[15px] leading-[24px] font-normal text-light-on-surface">
              {project.role}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
              Category
            </dt>
            <dd className="text-[15px] leading-[24px] font-normal text-light-on-surface">
              {project.category}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
              Year
            </dt>
            <dd className="text-[15px] leading-[24px] font-normal text-light-on-surface tabular-nums">
              {project.year}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
              Tools
            </dt>
            <dd className="text-[15px] leading-[24px] font-normal text-light-on-surface">
              {project.tools.join(', ')}
            </dd>
          </div>
        </dl>

        {/* Project Overview */}
        <section
          aria-labelledby="overview-heading"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pb-12 border-b border-light-border-subtle mb-12"
        >
          <div className="md:col-span-5">
            <h2
              id="overview-heading"
              className="text-[24px] leading-[32px] tracking-[-0.2px] font-medium text-light-on-surface"
            >
              Project Overview
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-[18px] leading-[28px] font-normal text-light-on-surface text-pretty">
              {project.overview}
            </p>
          </div>
        </section>

        {/* Key Objectives */}
        <section
          aria-labelledby="objectives-heading"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pb-12 border-b border-light-border-subtle mb-12"
        >
          <div className="md:col-span-5">
            <h2
              id="objectives-heading"
              className="text-[24px] leading-[32px] tracking-[-0.2px] font-medium text-light-on-surface"
            >
              Key Objectives
            </h2>
          </div>
          <div className="md:col-span-7">
            <ul className="flex flex-col gap-2 list-disc pl-5 text-light-on-surface">
              {project.objectives.map((objective, idx) => (
                <li
                  key={idx}
                  className="text-[18px] leading-[28px] font-normal text-light-on-surface text-pretty"
                >
                  {objective}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Design Process */}
        <section
          aria-labelledby="process-heading"
          className="pb-12 border-b border-light-border-subtle mb-12"
        >
          <div className="flex flex-col gap-1 mb-8">
            <h2
              id="process-heading"
              className="text-[24px] leading-[32px] tracking-[-0.2px] font-medium text-light-on-surface"
            >
              Design Process
            </h2>
            <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted">
              Structured stages from discovery to interface delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {project.process.map((stage) => (
              <article
                key={stage.step}
                className="h-full p-6 rounded-md border border-light-border-subtle bg-light-surface-elevated flex flex-col gap-2"
              >
                <header className="flex items-center justify-between gap-2">
                  <h3 className="text-[18px] leading-[26px] tracking-[-0.1px] font-medium text-light-on-surface">
                    {stage.title}
                  </h3>
                  <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted tabular-nums shrink-0">
                    {stage.step}
                  </span>
                </header>
                <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted text-pretty">
                  {stage.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* UI Showcase */}
        <section
          aria-labelledby="gallery-heading"
          className="pb-12 border-b border-light-border-subtle mb-8"
        >
          <div className="flex flex-col gap-1 mb-8">
            <h2
              id="gallery-heading"
              className="text-[24px] leading-[32px] tracking-[-0.2px] font-medium text-light-on-surface"
            >
              UI Showcase
            </h2>
            <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted">
              Selected screens and visual details from the interface.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.map((img, idx) => {
              const isSpanTwo = hasOddLeadSpan && idx === 0;
              return (
                <figure
                  key={`${img.alt}-${idx}`}
                  className={`flex flex-col gap-2 ${
                    isSpanTwo ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${img.alt}`}
                    className={`group relative ${
                      isSpanTwo ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    } w-full overflow-hidden rounded-md border border-light-border-subtle bg-light-surface-container hover:border-light-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 cursor-zoom-in`}
                  >
                    <ProjectImage
                      src={img.src}
                      alt={img.alt}
                      sizes={
                        isSpanTwo
                          ? '(max-width: 1152px) 100vw, 1152px'
                          : '(max-width: 768px) 100vw, 560px'
                      }
                      className="group-hover:scale-[1.015] transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
                    />
                  </button>
                </figure>
              );
            })}
          </div>
        </section>

        {/* Next Case Study Navigation */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
            Next Case Study
          </span>
          <Link
            href={`/projects/${nextProject.id}`}
            className="inline-flex items-center gap-2 text-[18px] leading-[26px] tracking-[-0.1px] font-medium text-light-on-surface hover:text-light-on-surface-muted transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </article>

      {/* Lightbox Viewer Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.alt}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-light-primary/90 backdrop-blur-xs flex flex-col items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4 text-light-on-primary">
              <p className="text-[14px] leading-[20px] font-medium truncate">
                {activeLightboxItem.alt}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[12px] leading-[16px] text-light-on-primary/70 tabular-nums">
                  {lightboxIndex + 1} / {project.gallery.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-elevated text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-light-surface-container border border-light-border-subtle">
              <ProjectImage
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                sizes="100vw"
                priority
              />
            </div>

            {project.gallery.length > 1 && (
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + project.gallery.length) %
                        project.gallery.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-elevated text-light-on-surface hover:bg-light-surface-container transition-colors text-[14px] font-medium cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % project.gallery.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-elevated text-light-on-surface hover:bg-light-surface-container transition-colors text-[14px] font-medium cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
