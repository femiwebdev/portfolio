import type { Metadata } from 'next';
import { clients } from '@/content/design';
import { projects } from '@/content/entries';
import { lede, skills } from '@/content/profile';
import { site } from '@/content/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'CV',
  description: `CV of ${site.name}: software engineer and graphic designer in ${site.location}.`,
  path: '/cv',
});

// One printable A4 sheet built from the same content as the site, so it stays current.
// `npm run cv` prints it to public/cv.pdf, the file the about page offers for download.
const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export default function CvPage() {
  const linkedin = site.socials.find((s) => s.label === 'LinkedIn');
  const github = site.socials.find((s) => s.label === 'GitHub');

  return (
    <main className="cv">
      <p className="cv-actions">
        <a href="/cv.pdf" download="Solomon-Olagoroye-CV.pdf">
          Download PDF
        </a>
        <a href="/about">Back to the site</a>
      </p>

      <article className="cv-sheet">
        <header className="cv-head">
          <div>
            <h1>{site.name}</h1>
            <p className="cv-role">Software engineer and graphic designer</p>
          </div>
          <ul className="cv-contact">
            <li>{site.location}</li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>
            </li>
            <li>
              <a href={site.url}>{host(site.url)}</a>
            </li>
            {github && (
              <li>
                <a href={github.href}>{host(github.href) + new URL(github.href).pathname}</a>
              </li>
            )}
            {linkedin && (
              <li>
                <a href={linkedin.href}>{host(linkedin.href) + new URL(linkedin.href).pathname.replace(/\/$/, '')}</a>
              </li>
            )}
          </ul>
        </header>

        <section className="cv-block">
          <h2>Profile</h2>
          <p>
            {lede} Most teams hire a designer, then an engineer; I do both, so the brand, the campaign and the codebase
            come from one pair of hands.
          </p>
        </section>

        <section className="cv-block">
          <h2>Skills</h2>
          <dl className="cv-skills">
            {skills.map((k) => (
              <div key={k.h}>
                <dt>{k.h}</dt>
                <dd>{k.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="cv-block">
          <h2>Selected engineering work</h2>
          {projects.map((p) => {
            const live = p.links?.find((l) => !l.href.includes('github.com')) ?? p.links?.[0];
            return (
              <div key={p.slug} className="cv-item">
                <h3>
                  {p.title}
                  <span>
                    {p.role}
                    {p.year ? ` · ${p.year}` : ''}
                  </span>
                </h3>
                {p.summary && <p>{p.summary}</p>}
                <p className="cv-meta">
                  {p.stack?.slice(0, 6).join(', ')}
                  {live && (
                    <>
                      {' · '}
                      <a href={live.href}>
                        {host(live.href) + (live.href.includes('github.com') ? new URL(live.href).pathname : '')}
                      </a>
                    </>
                  )}
                </p>
              </div>
            );
          })}
        </section>

        <section className="cv-block">
          <h2>Design work</h2>
          <p>
            Brand identities, campaign graphics and print for law firms, consultancies and consumer brands, including
            brand strategy and digital campaigns for O.M. Atoyebi SAN &amp; Partners (Omaplex Law Firm).
          </p>
          <p className="cv-meta">Clients: {clients.map((c) => c.name).join(', ')}</p>
        </section>

        <footer className="cv-foot">
          Case studies, screenshots and the full design archive: <a href={site.url}>{host(site.url)}</a>
        </footer>
      </article>
    </main>
  );
}
