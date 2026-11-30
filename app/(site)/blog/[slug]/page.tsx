import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RichText from '@/components/RichText';
import { getPost, posts } from '@/content/entries';
import { site } from '@/content/site';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: 'Writing' };
  return {
    title: post.title,
    description: post.intro,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', publishedTime: post.publishedAt, authors: [site.name] },
  };
}

export default async function ArticlePage({ params }: PageProps<'/blog/[slug]'>) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="day page article">
      <Link href="/blog" className="back">
        All writing
      </Link>
      <header className="article-head">
        <p className="post-meta">
          <time dateTime={post.publishedAt}>{post.date}</time>
          <span>{post.read} read</span>
          <span>{post.tag}</span>
        </p>
        <h1 className="paper-xl">{post.title}</h1>
      </header>
      <div className="article-body">
        {post.intro && !post.body ? <p>{post.intro}</p> : null}
        <RichText body={post.body} />
      </div>
    </article>
  );
}
