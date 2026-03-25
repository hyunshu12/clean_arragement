import type { MetadataRoute } from 'next';

import { getSiteUrl } from '@/lib/site/get-site-url';

const routes = ['/students', '/roles', '/assign', '/results', '/files', '/print'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === '/print' ? 'monthly' : 'weekly',
    priority: route === '/students' ? 1 : 0.7,
  }));
}
