import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import DesignGallery from '@/components/DesignGallery';
import { categories, designWork, clients } from '@/content/design';

export const metadata: Metadata = pageMeta({
  title: "Graphic design",
  description:
    "Brand identities, campaign graphics and print collateral for law firms, consultancies and consumer brands in Nigeria.",
  path: "/design",
});

const PROCESS = [
  { h: 'A short call', p: 'We agree the brief, the deadline and where the work has to live: print, signage, feed or site.' },
  { h: 'Two or three directions', p: 'Distinct routes, not variations on one idea, each shown on a real surface.' },
  { h: 'Refinement', p: 'One direction, tightened until it holds up at favicon size and on a shopfront.' },
  { h: 'Final files', p: 'Print-ready and screen-ready exports plus the source artwork, so nothing is locked to me.' },
];

const SECTORS = [
  'Law and professional services',
  'HR and consulting',
  'Wellness, beauty and hospitality',
  'Events and entertainment',
  'Technology and startups',
];

export default function DesignPage() {
  return (
    <div className="day paper-page">
      <header className="page-head paper-head">
        <p className="kicker">Graphic design</p>
        <h1 className="paper-xxl">Things I drew</h1>
        <p className="page-lede">
          Identities, campaign graphics and collateral that read at a glance and hold up in print. Made in Photoshop,
          Illustrator, Premiere Pro, Affinity and Figma. Select any piece to see it large.
        </p>
      </header>

      <DesignGallery work={designWork} categories={categories} />

      <section className="paper-band">
        <h2 className="paper-l">How a brief runs</h2>
        <ol className="steps">
          {PROCESS.map((s, i) => (
            <li key={s.h} className="crop">
              <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="paper-band paper-split">
        <div>
          <h2 className="paper-l">Working to a house style</h2>
          <p className="prose">
            Much of my design work is brand strategy for professional firms: promoting firm leadership and key industry
            figures, including Mr Atoyebi Oyetola, SAN, across digital channels. I am used to working to a house style,
            to a deadline, and with people whose names are on the work.
          </p>
        </div>
        <div className="paper-lists">
          <div>
            <h3 className="list-h">Sectors</h3>
            <ul className="tags">
              {SECTORS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="list-h">Clients include</h3>
            <ul className="tags">
              {clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="paper-band paper-cta">
        <h2 className="paper-xl">Tell me what you are launching.</h2>
        <p className="prose">
          Send the brief, the deadline and anything you already have: a logo, a rough sketch, a competitor you like. I
          will come back with scope, timeline and a quote.
        </p>
        <Link href="/about#contact" className="btn btn--ink">
          Start a design project
        </Link>
      </section>
    </div>
  );
}
