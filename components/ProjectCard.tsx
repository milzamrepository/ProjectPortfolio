'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type { PortfolioProject } from '@/data/projects';
import { ProjectImage } from './ProjectImage';

interface ProjectCardProps {
  project: PortfolioProject;
  metaText?: string;
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
}

export function ProjectCard({
  project,
  metaText,
  headingLevel = 'h3',
  priority = false,
}: ProjectCardProps) {
  const Heading = headingLevel;
  const displayMeta = metaText ?? project.category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.id}`}
        className="group h-full flex flex-col rounded-md border border-light-border-subtle bg-light-surface-elevated overflow-hidden hover:border-light-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-light-surface-container border-b border-light-border-subtle">
          <ProjectImage
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            priority={priority}
            sizes="(max-width: 768px) 100vw, 560px"
            className="group-hover:scale-[1.02] transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
          />
        </div>
        <div className="p-6 flex flex-col gap-2 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <Heading className="text-[18px] leading-[26px] tracking-[-0.1px] font-medium text-light-on-surface">
              {project.title}
            </Heading>
            <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted shrink-0 tabular-nums whitespace-nowrap">
              {displayMeta}
            </span>
          </div>
          <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted text-pretty">
            {project.summary}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
