import type { Metadata } from 'next';
import { getResolvedSlotStatus } from '@/lib/resolveProjectImages';
import { ImageUploadManager } from '@/components/ImageUploadManager';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Upload Images | Milzam Portfolio',
  description: 'Upload PNG, JPG, or WebP project images for the portfolio.',
};

interface UploadPageProps {
  searchParams: Promise<{ project?: string }>;
}

export default async function UploadPage({ searchParams }: UploadPageProps) {
  const { project } = await searchParams;
  const initialSlots = getResolvedSlotStatus();
  return (
    <ImageUploadManager
      initialSlots={initialSlots}
      initialProjectFilter={project}
    />
  );
}
