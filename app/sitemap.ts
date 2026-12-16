import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://mviraj.vercel.app/', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
