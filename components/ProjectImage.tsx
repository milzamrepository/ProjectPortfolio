'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Layers } from 'lucide-react';

interface ProjectImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

function ProjectImageInner({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className = '',
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-light-surface-container px-6 text-center">
        <Layers
          className="w-6 h-6 text-light-on-surface-muted"
          aria-hidden="true"
        />
        <span className="text-[13px] leading-[18px] font-medium text-light-on-surface-muted max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}

export function ProjectImage(props: ProjectImageProps) {
  return <ProjectImageInner key={props.src} {...props} />;
}
