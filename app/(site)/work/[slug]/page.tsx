import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import KineticHeadline from '@/components/KineticHeadline';
import Reveal from '@/components/Reveal';
import Doors from '@/components/Doors';
import { getProject, projects } from '@/content/entries';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: 'Case study' };
  return { title: project.title, description: project.summary, alternates: { canonical: `/work/${project.slug}` } };
}

export default async function CasePage({ params }: PageProps<'/work/[slug]'>) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const hasFull = Boolean(project.problem || project.metrics?.length);

  return (
    <>
      <section className="page-enter case-stage">
        <Link href="/work" className="back-link">
          All work
        </Link>

        <div className="eyebrow case-eyebrow">{project.eyebrow ?? 'case study'}</div>

        <KineticHeadline variant="case">{project.title}</KineticHeadline>

        {project.summary && <p className="case-summary">{project.summary}</p>}

        <div className="case-meta-row">
          {project.role && <Meta label="role" value={project.role} />}
          {project.year && <Meta label="year" value={project.year} />}
          {project.scope && <Meta label="scope" value={project.scope} />}
        </div>

        {hasFull && (
          <>
            <div className="case-cols">
              {project.problem && <Column heading="The problem" body={project.problem} />}
              {project.contribution && <Column heading="My role" body={project.contribution} />}
            </div>

            {project.screens?.length ? (
              <>
                <h2 className="case-section-h">The work</h2>
                <Reveal className="case-screens">
                  {project.screens.map((s, i) => (
                    <div key={i} className="mono case-screen">
                      {s}
                    </div>
                  ))}
                </Reveal>
              </>
            ) : null}

            {project.metrics?.length ? (
              <>
                <h2 className="case-section-h">The outcome</h2>
                <div className="case-metrics">
                  {project.metrics.map((m, i) => (
                    <Reveal key={i} className="case-metric">
                      <div className="case-metric-v">{m.v}</div>
                      <div className="case-metric-l">{m.l}</div>
                    </Reveal>
                  ))}
                </div>
              </>
            ) : null}
          </>
        )}

        {project.stack?.length ? (
          <>
            <h2 className="case-built-h">Built with</h2>
            <div className="case-stack">
              {project.stack.map((t) => (
                <span key={t} className="mono case-tag">
                  {t}
                </span>
              ))}
            </div>
          </>
        ) : null}

        <Reveal className="case-cta">
          <div className="case-cta-h">Got something to build?</div>
          <Link href="/about#contact" className="btn-solid">
            Start a project
          </Link>
        </Reveal>
      </section>
      <Doors />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mono case-meta-label">{label}</div>
      {value}
    </div>
  );
}

function Column({ heading, body }: { heading: string; body: string }) {
  return (
    <div>
      <h2 className="case-col-h">{heading}</h2>
      <p className="case-col-p">{body}</p>
    </div>
  );
}
