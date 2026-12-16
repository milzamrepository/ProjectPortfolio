'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isWorkActive =
    pathname === '/work' || pathname.startsWith('/projects');

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-border-subtle">
      <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-8">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-[18px] leading-[26px] tracking-[-0.1px] font-medium text-light-on-surface hover:text-light-on-surface-muted transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
        >
          Milzam Portfolio
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-8"
        >
          <Link
            href="/work"
            aria-current={isWorkActive ? 'page' : undefined}
            className={`text-[14px] leading-[20px] tracking-[0.1px] font-medium transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
              isWorkActive
                ? 'text-light-on-surface underline underline-offset-4'
                : 'text-light-on-surface-muted hover:text-light-on-surface'
            }`}
          >
            Work
          </Link>
          <Link
            href="/#about"
            className="text-[14px] leading-[20px] tracking-[0.1px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            About
          </Link>
          <Link
            href="/#contact"
            className="text-[14px] leading-[20px] tracking-[0.1px] font-medium text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-border-subtle bg-light-surface text-light-on-surface hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out shrink-0"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-light-border-subtle bg-light-surface px-6 py-4"
        >
          <div className="flex flex-col gap-2">
            <Link
              href="/work"
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isWorkActive ? 'page' : undefined}
              className={`py-2 text-[14px] leading-[20px] tracking-[0.1px] font-medium ${
                isWorkActive
                  ? 'text-light-on-surface'
                  : 'text-light-on-surface-muted hover:text-light-on-surface'
              }`}
            >
              Work
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[14px] leading-[20px] tracking-[0.1px] font-medium text-light-on-surface-muted hover:text-light-on-surface"
            >
              About
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[14px] leading-[20px] tracking-[0.1px] font-medium text-light-on-surface-muted hover:text-light-on-surface"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
