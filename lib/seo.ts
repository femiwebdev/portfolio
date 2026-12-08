import type { Metadata } from 'next';
import { site } from '@/content/site';

// Next merges metadata shallowly: a page that sets openGraph replaces the root's
// whole openGraph object. So every page gets the full set, never a partial one.
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  tags,
  canonical,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  tags?: string[];
  /** set when the page first appeared elsewhere (e.g. a post imported from dev.to) */
  canonical?: string;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: 'en_NG',
      ...(type === 'article' ? { publishedTime, authors: [site.name], tags } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: site.xHandle,
      site: site.xHandle,
    },
  };
}
