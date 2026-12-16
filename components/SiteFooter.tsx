'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export function SiteFooter() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-light-border-subtle bg-light-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted">
          © 2026 Milzam. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Home
          </Link>
          <Link
            href="/work"
            className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Work
          </Link>
          <Link
            href="/#about"
            className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            About
          </Link>
          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
