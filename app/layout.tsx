<<<<<<< HEAD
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
    'Viraj Madusanka portfolio – Full Stack Developer specializing in React, Next.js, React Native, and modern web technologies.',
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
    images: [{ url: `${site}/logo.png`, width: 512, height: 512 }],
  },
  twitter: { card: 'summary', title: 'Viraj Madusanka | Portfolio', description: 'Official portfolio of Viraj Madusanka, Full Stack Developer.', images: [`${site}/logo.png`] },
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
=======
import { Inter } from 'next/font/google'
import './globals.css'
import { ReactNode } from 'react'
import { url } from 'inspector';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: "Viraj Madusanka | Full Stack Developer",
  description:
    "Viraj Madusanka portfolio – Full Stack Developer specializing in React, Next.js, React Native, and modern web technologies.",
  keywords: [
    "Viraj Madusanka",
    "Viraj portfolio",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Sri Lanka Developer",
  ],
  authors: [{ name: "Viraj Madusanka" }],
  robots: "index, follow",
  openGraph: {
    title: "Viraj Madusanka | Portfolio",
    description:
      "Official portfolio of Viraj Madusanka, Full Stack Developer.",
    url: "https://mviraj.vercel.app",
    siteName: "Viraj Portfolio",
    type: "website",
    images: [
      {
        url:
        'https://mviraj.vercel.app/logo.png',
        width:512,
        height:512,
      }
    ],
  },
};


interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        {/* Structured Data for Google Logo */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Viraj Madusanka",
              "url": "https://mviraj.vercel.app",
              "logo": "https://mviraj.vercel.app/logo.png"
            }),
          }}
        />
      </head>
      
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
>>>>>>> ba0ae833cde62ee4d22f0621acde572e08fc1ad6
