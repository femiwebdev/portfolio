import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RichText from '@/components/RichText';
import ShareRow from '@/components/ShareRow';
import { getPost, getPosts } from '@/lib/posts';
import { site } from '@/content/site';
import { pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: 'Writing' };
  return pageMeta({
    title: post.title,
    description: post.intro ?? `${post.title}, by Femi Olagoroye.`,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    tags: [post.tag],
    canonical: post.original?.url,
  });
}

export default async function ArticlePage({ params }: PageProps<'/blog/[slug]'>) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="day page article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.intro,
            datePublished: post.publishedAt,
            keywords: post.tag,
            url: `${site.url}/blog/${post.slug}`,
            author: { '@id': `${site.url}/#person` },
            publisher: { '@id': `${site.url}/#person` },
            mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          }).replace(/</g, '\\u003c'),
        }}
      />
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
        {post.original && (
          <p className="article-original">
            First published on{' '}
            <a href={post.original.url} target="_blank" rel="noopener noreferrer">
              {post.original.name}
            </a>
            .
          </p>
        )}
      </header>
      <div className="article-body">
        {post.intro && !post.body ? <p>{post.intro}</p> : null}
        <RichText body={post.body} />
      </div>
      <ShareRow url={`${site.url}/blog/${post.slug}`} title={post.title} />
    </article>
  );
}
