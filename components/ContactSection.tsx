'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const EMAIL = 'milzam41@gmail.com';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      }
    } catch {
      // Fallback handled silently
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-20"
    >
      <div className="p-6 md:p-8 rounded-md border border-light-border-subtle bg-light-surface-elevated flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
              Contact
            </span>
            <h2
              id="contact-heading"
              className="text-[26px] leading-[32px] tracking-[-0.3px] md:text-[36px] md:leading-[44px] md:tracking-[-0.5px] font-normal text-light-on-surface"
            >
              Let’s start a conversation
            </h2>
            <p className="text-[15px] leading-[24px] font-normal text-light-on-surface-muted text-pretty">
              Available for UI/UX design collaborations, product reviews, and
              digital interface projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                Email Milzam
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-light-surface-container text-light-on-surface border border-light-border-subtle hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <Check
                  className="w-4 h-4 text-light-on-surface"
                  aria-hidden="true"
                />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                {copied ? 'Copied email' : EMAIL}
              </span>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-light-border-subtle flex flex-wrap items-center justify-between gap-4">
          <span className="text-[12px] leading-[16px] tracking-[0.4px] font-normal text-light-on-surface-muted uppercase">
            Connect with me
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://dribbble.com/milzmm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface text-light-on-surface border border-light-border-subtle hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                Dribbble
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/milzamabielhadyan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface text-light-on-surface border border-light-border-subtle hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              <span className="text-[14px] leading-[20px] tracking-[0.1px] font-medium">
                LinkedIn
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
