import { getPost, getPosts } from '@/lib/posts';
import { dayCard, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Article by Femi Olagoroye';

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return dayCard({
    kicker: post ? `Writing · ${post.tag}` : 'Writing',
    title: post?.title ?? 'Notes on craft',
    foot: post ? `${post.date} · ${post.read} read` : 'Engineering and design',
  });
}
