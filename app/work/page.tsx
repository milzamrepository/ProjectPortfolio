import type { Metadata } from 'next';
import { resolveProjectsWithLocalImages } from '@/lib/resolveProjectImages';
import { WorkArchiveClient } from '@/components/WorkArchiveClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Work | Milzam UI/UX Designer Portfolio',
  description:
    'Explore UI/UX design case studies by Milzam across mobile apps, business web platforms, and desktop landing pages.',
  openGraph: {
    title: 'Work | Milzam UI/UX Designer Portfolio',
    description: 'Browse all UI/UX design projects by Milzam with category filtering.',
    type: 'website',
  },
};

export default function WorkPage() {
  const projects = resolveProjectsWithLocalImages();

  return <WorkArchiveClient projects={projects} />;
}
