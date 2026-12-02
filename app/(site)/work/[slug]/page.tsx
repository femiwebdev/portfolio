import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProject, projects } from '@/content/entries';
import { pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: 'Case study' };
  return pageMeta({
    title: `${project.title}: case study`,
    description: project.summary ?? `${project.title}, built by Femi Olagoroye.`,
    path: `/work/${project.slug}`,
    type: 'article',
  });
}

export default async function CasePage({ params }: PageProps<'/work/[slug]'>) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  // shown in the browser bar above each screenshot
  const live = project.links?.find((l) => !l.href.includes('github.com'));
  const host = live ? new URL(live.href).hostname.replace(/^www\./, '') : null;

  return (
    <article className="night page case">
      <Link href="/work" className="back">
        All engineering work
      </Link>

      <header className="case-head">
        {project.eyebrow && <p className="kicker">{project.eyebrow}</p>}
        <h1 className="display-xxl">{project.title}</h1>
        {project.summary && <p className="page-lede">{project.summary}</p>}
        {project.links?.length ? (
          <p className="case-links">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="sec-link">
                {l.label}
              </a>
            ))}
          </p>
        ) : null}
      </header>

      <dl className="facts-grid case-facts">
        {project.role && (
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
        )}
        {project.year && (
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
        )}
        {project.scope && (
          <div>
            <dt>Scope</dt>
            <dd>{project.scope}</dd>
          </div>
        )}
        {project.stack?.length ? (
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(', ')}</dd>
          </div>
        ) : null}
      </dl>

      {(project.problem || project.contribution) && (
        <div className="case-cols">
          {project.problem && (
            <section>
              <h2 className="display-m">The problem</h2>
              <p>{project.problem}</p>
            </section>
          )}
          {project.contribution && (
            <section>
              <h2 className="display-m">What I did</h2>
              <p>{project.contribution}</p>
            </section>
          )}
        </div>
      )}

      {project.screens?.length ? (
        <section className="case-block">
          <h2 className="display-l">The work</h2>
          <div className="case-screens">
            {project.screens
              .filter((s) => !s.phone)
              .map((s) => (
                <figure key={s.src} className="case-shot">
                  {host && (
                    <span className="case-bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span>{host}</span>
                    </span>
                  )}
                  <a href={s.src} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes="(max-width: 860px) 92vw, 46vw"
                    />
                  </a>
                </figure>
              ))}
          </div>
          {project.screens.some((s) => s.phone) && (
            <div className="case-phones">
              {project.screens
                .filter((s) => s.phone)
                .map((s) => (
                  <figure key={s.src} className="case-phone">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes="(max-width: 860px) 60vw, 280px"
                    />
                  </figure>
                ))}
            </div>
          )}
        </section>
      ) : null}

      {project.metrics?.length ? (
        <section className="case-block">
          <h2 className="display-l">The outcome</h2>
          <dl className="metrics">
            {project.metrics.map((m) => (
              <div key={m.l}>
                <dt>{m.l}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <div className="case-cta">
        <p className="display-l">Got something to build?</p>
        <Link href="/about#contact" className="btn">
          Start a project
        </Link>
      </div>
    </article>
  );
}
