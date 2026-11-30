import Link from 'next/link';
import { projects } from '@/content/entries';
import { site } from '@/content/site';

export default function BuiltList() {
  return (
    <>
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
    </>
  );
}
