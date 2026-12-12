import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import 'lenis/dist/lenis.css';
import './globals.css';

const site = 'https://mviraj.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: 'Viraj Madusanka | Full Stack Developer',
  description:
    'Viraj Madusanka portfolio – Full Stack Developer specializing in React, Next.js and modern web technologies.',
  keywords: ['Viraj Madusanka', 'Viraj portfolio', 'Full Stack Developer', 'React Developer', 'Next.js Developer', 'Sri Lanka Developer'],
  authors: [{ name: 'Viraj Madusanka' }],
  robots: 'index, follow',
  alternates: { canonical: '/' },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Viraj Madusanka | Portfolio',
    description: 'Official portfolio of Viraj Madusanka, Full Stack Developer.',
    url: site,
    siteName: 'Viraj Portfolio',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Viraj Weerathunga, full-stack developer' }],
  },
  twitter: { card: 'summary_large_image', title: 'Viraj Madusanka | Portfolio', description: 'Official portfolio of Viraj Madusanka, Full Stack Developer.', images: ['/og.jpg'] },
};

export const viewport: Viewport = { themeColor: '#14102B' };

const structuredData = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'Viraj Madusanka', url: site, logo: `${site}/logo.png` },
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Viraj Weerathunga',
    alternateName: 'Viraj Madusanka',
    url: site,
    image: `${site}/media/portrait/viraj.webp`,
    jobTitle: 'Full Stack Developer',
    email: 'mailto:mviraj975@gmail.com',
    sameAs: ['https://github.com/viraj2001-j'],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'ICBT Campus' },
  },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
