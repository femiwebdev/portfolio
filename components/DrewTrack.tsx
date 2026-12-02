import Image from 'next/image';
import Link from 'next/link';
import PinTrack from './PinTrack';
import { categories, designWork } from '@/content/design';

const pad = (n: number) => String(n).padStart(2, '0');

const FEATURED = ['democracy-day', 'titans-chamber', 'girls-night', 'ovip-2026', 'spa-tote', 'eclat'];

// The design teaser in the same pinned card row as the engineering work, on paper:
// each card carries the artwork, and hovering fills it with LED green.
export default function DrewTrack({ heading }: { heading: React.ReactNode }) {
  const featured = FEATURED.map((s) => designWork.find((d) => d.slug === s)).filter((d) => d !== undefined);
  const total = featured.length + 1; // + the archive card
  const label = (k: string) => categories.find((c) => c.key === k)?.label ?? k;

  return (
    <PinTrack heading={heading} total={total} tone="day">
      {featured.map((d, i) => (
        <Link key={d.slug} href="/design" className="wt-card wt-card--art" data-cursor="View">
          <span className="wt-top">
            <span>{d.client}</span>
            <span>
              {pad(i + 1)} / {pad(total)}
            </span>
          </span>
          <span className={`wt-plate${d.contain ? ' wt-plate--contain' : ''}${d.dark ? ' is-dark' : ''}`}>
            <Image src={d.src} alt={d.alt} width={d.width} height={d.height} sizes="(max-width: 760px) 80vw, 36vw" />
            <span className="wt-idx" aria-hidden="true">
              {pad(i + 1)}
            </span>
          </span>
          <span className="wt-body">
            <span className="wt-title">{d.title}</span>
            <span className="wt-ds">{d.note}</span>
            <span className="wt-rs">
              <span>{label(d.category)}</span>
            </span>
          </span>
        </Link>
      ))}
      <Link href="/design" className="wt-card wt-card--more" data-cursor="View">
        <span className="wt-top">
          <span>Design archive</span>
          <span>
            {pad(total)} / {pad(total)}
          </span>
        </span>
        <span className="wt-idx" aria-hidden="true">
          ↗
        </span>
        <span className="wt-body">
          <span className="wt-title">All {designWork.length} pieces</span>
          <span className="wt-ttl">
            Identities, campaigns and print for law firms, consultancies and consumer brands.
          </span>
        </span>
      </Link>
    </PinTrack>
  );
}
