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
    <article className="article">
      <Link href="/blog" className="back-link">
        All writing
      </Link>
      <div className="article-meta">
        <time dateTime={post.publishedAt}>{post.date}</time>
        <span>{post.read} read</span>
        <span className="tag">{post.tag}</span>
      </div>
      <h1>{post.title}</h1>
      {post.intro && !post.body ? <p>{post.intro}</p> : null}
      <RichText body={post.body} />
    </article>
  );
}
