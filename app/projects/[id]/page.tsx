import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PORTFOLIO_PROJECTS, getProjectById } from '@/data/projects';
import { resolveProjectsWithLocalImages } from '@/lib/resolveProjectImages';
import { CaseStudyView } from '@/components/CaseStudyView';

export const dynamic = 'force-dynamic';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return {
      title: 'Case Study Not Found | Milzam Portfolio',
    };
  }

  return {
    title: `${project.title} | Milzam Portfolio`,
    description: `Detailed UI/UX case study for ${project.title} covering project overview, role, tools, objectives, design process, and UI showcase.`,
    openGraph: {
      title: `${project.title} Case Study | Milzam UI/UX Designer Portfolio`,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projects = resolveProjectsWithLocalImages();
  const currentIndex = projects.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
