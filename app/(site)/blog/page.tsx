import type { Metadata } from 'next';
import Link from 'next/link';
import { sortedPosts } from '@/content/entries';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes on craft: engineering, design, and the space where they overlap.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <section className="day page">
      <header className="page-head">
        <p className="kicker">Writing</p>
        <h1 className="paper-xxl">Notes on craft</h1>
        <p className="page-lede">Engineering, design, and the space where they overlap.</p>
      </header>
      <ul className="posts">
        {sortedPosts().map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="post-row">
              <span className="post-title">{p.title}</span>
              <span className="post-meta">
                <time dateTime={p.publishedAt}>{p.date}</time>
                <span>{p.read} read</span>
                <span>{p.tag}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
