'use client';

import { useState } from 'react';
import type { PortfolioProject, ProjectCategory } from '@/data/projects';
import { ProjectCard } from './ProjectCard';

type FilterValue = 'All' | ProjectCategory;

const FILTERS: FilterValue[] = ['All', 'Mobile App', 'Website'];

interface WorkArchiveClientProps {
  projects: PortfolioProject[];
}

export function WorkArchiveClient({ projects }: WorkArchiveClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === selectedCategory
        );

  const countLabel = `${filteredProjects.length} ${
    filteredProjects.length === 1 ? 'project' : 'projects'
  }`;

  return (
    <>
      {/* Page Header & Category Filters */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 pt-12 pb-8 border-b border-light-border-subtle">
        <div className="flex flex-col gap-4 max-w-2xl mb-8">
          <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
            Archive
          </span>
          <h1 className="text-[32px] leading-[38px] tracking-[-0.6px] md:text-[56px] md:leading-[62px] md:tracking-[-1.2px] font-normal text-light-on-surface text-balance">
            All Work
          </h1>
          <p className="text-[18px] leading-[28px] font-normal text-light-on-surface-muted text-pretty">
            Selected UI/UX projects or case studies across mobile applications
            and desktop website.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(filter)}
                  className={`inline-flex items-center px-4 py-2 rounded-full border transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-elevated text-light-on-surface border-light-border-subtle hover:border-light-primary'
                  }`}
                >
                  <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                    {filter}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted tabular-nums">
            {countLabel}
          </p>
        </div>
      </section>

      {/* Filtered Projects Grid */}
      <section
        aria-label="Projects list"
        className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-20"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              metaText={`${project.category} · ${project.year}`}
              headingLevel="h2"
              priority={index < 2}
            />
          ))}
        </div>
      </section>
    </>
  );
}
