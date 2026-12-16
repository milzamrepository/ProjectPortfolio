'use client';

import { useState, type ChangeEvent, type DragEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Trash2, Upload } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '@/data/projects';
import {
  IMAGE_SLOT_DEFINITIONS,
  type ImageSlotDefinition,
  type ImageSlotKey,
} from '@/lib/imageSlots';

interface ImageUploadManagerProps {
  initialSlots: Record<ImageSlotKey, string | null>;
  initialProjectFilter?: string;
}

export function ImageUploadManager({
  initialSlots,
  initialProjectFilter,
}: ImageUploadManagerProps) {
  const router = useRouter();
  const validInitialProject = PORTFOLIO_PROJECTS.some(
    (p) => p.id === initialProjectFilter
  )
    ? initialProjectFilter
    : 'all';

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    validInitialProject ?? 'all'
  );
  const [slots, setSlots] =
    useState<Record<ImageSlotKey, string | null>>(initialSlots);
  const [uploadingKey, setUploadingKey] = useState<ImageSlotKey | null>(null);
  const [dragActiveKey, setDragActiveKey] = useState<ImageSlotKey | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [cacheBust, setCacheBust] = useState<number>(0);

  const uploadedCount = Object.values(slots).filter(Boolean).length;

  const projectGroups = PORTFOLIO_PROJECTS.filter((project) =>
    selectedProjectId === 'all' ? true : project.id === selectedProjectId
  ).map((project) => ({
    project,
    slots: IMAGE_SLOT_DEFINITIONS.filter((def) => def.projectId === project.id),
  }));

  async function uploadFile(slotKey: ImageSlotKey, file: File) {
    setErrorMsg(null);
    setUploadingKey(slotKey);

    try {
      const formData = new FormData();
      formData.append('slot', slotKey);
      formData.append('file', file);

      const res = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to upload image.');
        return;
      }

      setSlots(data.slots);
      setCacheBust((prev) => prev + 1);
      router.refresh();
    } catch {
      setErrorMsg('Network error while uploading image.');
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleRemove(slotKey: ImageSlotKey) {
    setErrorMsg(null);
    setUploadingKey(slotKey);
    try {
      const res = await fetch(
        `/api/upload-image?slot=${encodeURIComponent(slotKey)}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to remove image.');
        return;
      }
      setSlots(data.slots);
      setCacheBust((prev) => prev + 1);
      router.refresh();
    } catch {
      setErrorMsg('Network error while removing image.');
    } finally {
      setUploadingKey(null);
    }
  }

  function handleInputChange(
    slotKey: ImageSlotKey,
    e: ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (file) {
      void uploadFile(slotKey, file);
    }
    e.target.value = '';
  }

  function handleDrop(slotKey: ImageSlotKey, e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragActiveKey(null);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void uploadFile(slotKey, file);
    }
  }

  function renderSlotCard(slot: ImageSlotDefinition) {
    const currentUrl = slots[slot.key];
    const isUploading = uploadingKey === slot.key;
    const isDragging = dragActiveKey === slot.key;
    const previewSrc = currentUrl
      ? cacheBust
        ? `${currentUrl}${currentUrl.includes('?') ? '&' : '?'}t=${cacheBust}`
        : currentUrl
      : null;
    const savedDisplayPath = currentUrl ? currentUrl.split('?')[0] : null;

    return (
      <div
        key={slot.key}
        className="rounded-md border border-light-border-subtle bg-light-surface-elevated p-6 flex flex-col gap-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-[16px] leading-[22px] font-medium text-light-on-surface">
              {slot.label}
            </h3>
            <p className="text-[13px] leading-[18px] text-light-on-surface-muted">
              {slot.description}
            </p>
          </div>
          {currentUrl && (
            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-700 shrink-0">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Ready
            </span>
          )}
        </div>

        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragActiveKey(slot.key);
          }}
          onDragLeave={() => setDragActiveKey(null)}
          onDrop={(e) => handleDrop(slot.key, e)}
          className={`relative aspect-[4/3] w-full rounded-md border overflow-hidden flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors duration-150 ${
            isDragging
              ? 'border-light-primary bg-light-surface-container'
              : 'border-dashed border-light-border-strong bg-light-surface-container hover:border-light-primary'
          }`}
        >
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => handleInputChange(slot.key, e)}
            className="sr-only"
          />
          {previewSrc ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewSrc}
                alt={`${slot.projectTitle} — ${slot.label}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/45 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-elevated text-light-on-surface text-[13px] font-medium shadow-sm">
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  Replace image
                </span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 px-6 text-center">
              <Upload
                className="w-6 h-6 text-light-on-surface-muted"
                aria-hidden="true"
              />
              <span className="text-[14px] font-medium text-light-on-surface">
                {isUploading
                  ? 'Uploading...'
                  : 'Click to choose or drag & drop'}
              </span>
              <span className="text-[12px] text-light-on-surface-muted">
                PNG, JPG, or WebP up to 15 MB
              </span>
            </div>
          )}
        </label>

        <div className="flex items-center justify-between gap-4 pt-1">
          <span className="text-[12px] text-light-on-surface-muted truncate">
            {savedDisplayPath
              ? `Saved as ${savedDisplayPath}`
              : `Target: /images/${slot.stem}.${slot.defaultExt}`}
          </span>
          {currentUrl && (
            <button
              type="button"
              onClick={() => handleRemove(slot.key)}
              disabled={isUploading}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-light-on-surface-muted hover:text-red-700 transition-colors cursor-pointer shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Remove
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href={
            selectedProjectId !== 'all'
              ? `/projects/${selectedProjectId}`
              : '/work'
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-border-subtle bg-light-surface-elevated text-light-on-surface hover:border-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="text-[14px] leading-[20px] font-medium">
            {selectedProjectId !== 'all' ? 'Back to case study' : 'Back to work'}
          </span>
        </Link>

        <span className="text-[12px] leading-[16px] tracking-[0.4px] text-light-on-surface-muted tabular-nums">
          {uploadedCount} of {IMAGE_SLOT_DEFINITIONS.length} slots filled
        </span>
      </div>

      <header className="flex flex-col gap-3 max-w-2xl pb-8 border-b border-light-border-subtle mb-8">
        <span className="text-[12px] leading-[16px] tracking-[0.4px] text-light-on-surface-muted uppercase">
          Portfolio Assets
        </span>
        <h1 className="text-[32px] leading-[38px] tracking-[-0.6px] md:text-[42px] md:leading-[48px] md:tracking-[-0.8px] font-normal text-light-on-surface text-balance">
          Manage Project &amp; UI Showcase Images
        </h1>
        <p className="text-[16px] leading-[24px] text-light-on-surface-muted text-pretty">
          Every project has its own dedicated Card Thumbnail and UI Showcase
          slots so screens stay separate across projects. Optional showcase
          slots only appear on the case study page once you upload an image for
          them.
        </p>

        <div
          role="group"
          aria-label="Filter upload slots by project"
          className="flex flex-wrap items-center gap-2 pt-2"
        >
          <button
            type="button"
            aria-pressed={selectedProjectId === 'all'}
            onClick={() => setSelectedProjectId('all')}
            className={`inline-flex items-center px-3.5 py-1.5 rounded-full border text-[12px] leading-[16px] tracking-[0.4px] transition-colors cursor-pointer ${
              selectedProjectId === 'all'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-elevated text-light-on-surface border-light-border-subtle hover:border-light-primary'
            }`}
          >
            All Projects
          </button>
          {PORTFOLIO_PROJECTS.map((project) => {
            const isActive = selectedProjectId === project.id;
            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedProjectId(project.id)}
                className={`inline-flex items-center px-3.5 py-1.5 rounded-full border text-[12px] leading-[16px] tracking-[0.4px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-elevated text-light-on-surface border-light-border-subtle hover:border-light-primary'
                }`}
              >
                {project.title}
              </button>
            );
          })}
        </div>
      </header>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-md border border-red-300 bg-red-50 text-[14px] text-red-800"
        >
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col gap-12">
        {projectGroups.map(({ project, slots: groupSlots }) => (
          <div key={project.id} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-light-border-subtle">
              <h2 className="text-[20px] leading-[28px] font-medium text-light-on-surface">
                {project.title}
              </h2>
              <Link
                href={`/projects/${project.id}`}
                className="text-[13px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors"
              >
                Open case study
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {groupSlots.map((slot) => renderSlotCard(slot))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-8 border-t border-light-border-subtle flex flex-wrap items-center justify-between gap-4">
        <p className="text-[14px] text-light-on-surface-muted">
          Uploaded files update Home, Work, and all Case Study pages
          immediately.
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-light-border-strong bg-light-surface-elevated text-light-on-surface hover:border-light-primary text-[14px] font-medium transition-colors"
          >
            View Home
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-hover text-[14px] font-medium transition-colors"
          >
            View Work
          </Link>
        </div>
      </div>
    </section>
  );
}
