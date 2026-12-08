import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { projects } from '@/content/entries';
import { getPosts } from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/work', '/design', '/about', '/blog'].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: now, priority: 0.6 })),
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.publishedAt), priority: 0.5 })),
  ];
}
