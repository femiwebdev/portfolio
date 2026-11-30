import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { projects } from '@/content/entries';
import { site } from '@/content/site';

export const metadata: Metadata = pageMeta({
  title: "Engineering work",
  description:
    "Web products built end to end by Femi Olagoroye: brand, interface, front end, API and data.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section className="night page">
      <header className="page-head">
        <p className="kicker">Engineering</p>
        <h1 className="display-xxl">Things I built</h1>
        <p className="page-lede">
          Web products taken end to end: brand, interface, front end, API and data, by one person.
        </p>
      </header>

      <ul className="built-list">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="built-row" data-cursor="View">
              <span className="built-title">{p.title}</span>
              <span className="built-meta">
                <span>{p.role}</span>
                <span>{p.year}</span>
                <span className="built-result">{p.result}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="built-note">
        More case studies are being written up. The code lives on{' '}
        <a href={site.socials[0].href} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{' '}
        in the meantime.
      </p>
    </section>
  );
}
