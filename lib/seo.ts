import type { Metadata } from 'next';
import { site } from '@/content/site';

/**
 * Complete metadata for one page. Next merges metadata shallowly, so a page
 * that sets `openGraph` or `twitter` replaces the root's object entirely; this
 * helper always fills every field (title, description, canonical URL, site
 * name, locale, type, creator) so link previews never fall back to the home
 * page's text. Share images come from the nearest `opengraph-image` file.
 */
export function pageMeta({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  tags,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  tags?: string[];
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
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
