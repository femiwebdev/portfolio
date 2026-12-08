import type { Metadata } from 'next';
import Link from 'next/link';
import { getPosts } from '@/lib/posts';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Writing',
  description: 'Notes on craft from Femi Olagoroye: engineering, design, and the space where they overlap.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <section className="day page">
      <header className="page-head">
        <p className="kicker">Writing</p>
        <h1 className="paper-xxl">Notes on craft</h1>
        <p className="page-lede">Engineering, design, and the space where they overlap.</p>
        <a href="/feed.xml" className="sec-link">
          Follow by RSS
        </a>
      </header>
      <ul className="posts">
        {getPosts().map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="post-row" data-cursor="Read">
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
