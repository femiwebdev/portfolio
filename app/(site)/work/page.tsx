import Link from 'next/link';
import type { Metadata } from 'next';
import KineticHeadline from '@/components/KineticHeadline';
import Doors from '@/components/Doors';
import { projects } from '@/content/entries';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected engineering work, 2022 to 2026: web products built end to end.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {

  return (
    <>
      <div className="page-enter work-list">
        <div className="eyebrow">selected work — 2022 / 2026</div>
        <h1 className="reactive-slant work-title">Things I built.</h1>

        {projects.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="project-row">
            <div className="work-row-inner">
              <div className="work-row-lead">
                <span className="mono work-row-n">{p.n}</span>
                <KineticHeadline variant="work">{p.title}</KineticHeadline>
              </div>
              <div className="work-row-meta">
                <div className="work-row-role">{p.role}</div>
                <div className="mono work-row-result">{p.result}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <Doors />
    </>
  );
}
