import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { sortedPosts } from '@/content/entries';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes on craft: engineering, design, and the space where they overlap.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <section className="blog-head blog-page">
      <p className="eyebrow">writing</p>
      <h1>Notes on craft.</h1>
      <p className="blog-sub">Engineering, design, and the space where they overlap.</p>
      <div className="blog-grid">
        {sortedPosts().map((p) => (
          <Reveal as="div" key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="post-row">
              <div className="post-meta">
                <time dateTime={p.publishedAt}>{p.date}</time>
                <span>{p.read} read</span>
                <span className="tag">{p.tag}</span>
              </div>
              <span className="post-title">{p.title}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
