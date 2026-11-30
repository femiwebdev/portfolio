import { getProject, projects } from '@/content/entries';
import { nightCard, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Case study by Femi Olagoroye';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return nightCard({
    kicker: 'Case study',
    title: project?.title ?? 'Case study',
    foot: project ? [project.role, project.year, project.result].filter(Boolean).join(' · ') : 'Engineering work',
  });
}
