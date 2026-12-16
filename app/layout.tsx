import type { Metadata } from 'next';
import { Roboto, Roboto_Mono } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MotionShell } from '@/components/MotionShell';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-roboto-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Milzam | UI/UX Designer Portfolio',
  description:
    'Minimalist portfolio of Milzam, a UI/UX Designer focused on mobile applications, business web platforms, and editorial digital products.',
  openGraph: {
    title: 'Milzam | UI/UX Designer Portfolio',
    description:
      'Selected UI/UX design case studies including KBstar Mobile Banking App, KBstarbiz, Trust Solutions, and IT Consultant landing page.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Milzam | UI/UX Designer Portfolio',
    description:
      'Selected UI/UX design case studies including KBstar Mobile Banking App, KBstarbiz, Trust Solutions, and IT Consultant landing page.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoMono.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-sans antialiased selection:bg-light-primary selection:text-light-on-primary"
      >
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <MotionShell>
            <main className="flex-1">{children}</main>
          </MotionShell>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
