import type { MetadataRoute } from 'next';
import { projects } from '@/lib/content';
import { posts } from '@/lib/posts';

const BASE = 'https://lunarpanda.me';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/blog'].map((path) => ({
    url: `${BASE}${path}/`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.7,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${BASE}/projects/${p.slug}/`,
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  const postRoutes = posts.map((p) => ({
    url: `${BASE}/blog/${p.slug}/`,
    lastModified: p.date,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
