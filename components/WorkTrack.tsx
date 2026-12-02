import Link from 'next/link';
import PinTrack from './PinTrack';
import { projects } from '@/content/entries';
import { site } from '@/content/site';

const pad = (n: number) => String(n).padStart(2, '0');

// Engineering projects as a pinned row of cards; hovering one fills it with LED green.
export default function WorkTrack({ heading }: { heading: React.ReactNode }) {
  const total = projects.length + 1; // + the GitHub card

  return (
    <PinTrack heading={heading} total={total}>
      {projects.map((p, i) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className="wt-card" data-cursor="Read">
          <span className="wt-top">
            <span>{p.role}</span>
            <span>
              {p.year ? `${p.year} · ` : ''}
              {pad(i + 1)} / {pad(total)}
            </span>
          </span>
          <span className="wt-idx" aria-hidden="true">
            {pad(i + 1)}
          </span>
          <span className="wt-body">
            <span className="wt-title">{p.title}</span>
            <span className="wt-ttl">{p.result}</span>
            {p.summary && <span className="wt-ds">{p.summary}</span>}
            {p.stack && (
              <span className="wt-rs">
                {p.stack.slice(0, 4).map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </span>
            )}
          </span>
        </Link>
      ))}
      <a
        href={site.socials[0].href}
        className="wt-card wt-card--more"
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="GitHub"
      >
        <span className="wt-top">
          <span>Open source</span>
          <span>
            {pad(total)} / {pad(total)}
          </span>
        </span>
        <span className="wt-idx" aria-hidden="true">
          ↗
        </span>
        <span className="wt-body">
          <span className="wt-title">More on GitHub</span>
          <span className="wt-ttl">More case studies are being written up. The code is public in the meantime.</span>
        </span>
      </a>
    </PinTrack>
  );
}
