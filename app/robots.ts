// app/robots.ts
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/', // Pages you don't want Google to see
    },
    sitemap: 'https://mviraj.vercel.app/sitemap.xml',
  }
}