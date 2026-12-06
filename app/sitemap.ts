<<<<<<< HEAD
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://mviraj.vercel.app/', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
=======
// app/sitemap.ts
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mviraj.vercel.app/'; // Change this to your actual URL

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    // Add other pages if you have them (e.g., /projects, /blog)
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
>>>>>>> ba0ae833cde62ee4d22f0621acde572e08fc1ad6
