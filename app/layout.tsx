import { Inter } from 'next/font/google'
import './globals.css'
import { ReactNode } from 'react'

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
  },
};


interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}