import type { Metadata } from 'next';
import Link from 'next/link';
import DesignGallery from '@/components/DesignGallery';
import { categories, designWork, clients } from '@/content/design';

export const metadata: Metadata = {
  title: 'Graphic design',
  description:
    'Brand identities, campaign graphics and print collateral for law firms, consultancies and consumer brands in Nigeria.',
  alternates: { canonical: '/design' },
};

const PROCESS = [
  { h: 'A short call', p: 'We agree the brief, the deadline and where the work has to live: print, signage, feed or site.' },
  { h: 'Two or three directions', p: 'Distinct routes, not variations on one idea, each shown on a real surface.' },
  { h: 'Refinement', p: 'One direction, tightened until it holds up at favicon size and on a shopfront.' },
  { h: 'Final files', p: 'Print-ready and screen-ready exports plus the source artwork, so nothing is locked to me.' },
];

export default function DesignPage() {
  return (
    <div className="paper-page">
      <header className="paper-hero">
        <h1 className="paper-title">Work that reads at a glance and holds up in print.</h1>
        <p className="paper-lede">
          Identities, campaign graphics and collateral for law firms, consultancies and consumer brands,
          made in Photoshop, Illustrator, Premiere Pro, Affinity and Figma. Select any piece to see it large.
        </p>
      </header>

      <DesignGallery work={designWork} categories={categories} />

      <section className="paper-band">
        <h2 className="paper-h2">How a brief runs</h2>
        <ol className="paper-steps">
          {PROCESS.map((s) => (
            <li key={s.h}>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="paper-band paper-split">
        <div>
          <h2 className="paper-h2">Working to a house style</h2>
          <p className="paper-prose">
            Much of my design work is brand strategy for professional firms: promoting firm leadership and key
            industry figures, including Mr Atoyebi Oyetola, SAN, across digital channels. I am used to working to a
            house style, to a deadline, and with people whose names are on the work.
          </p>
        </div>
        <div>
          <h3 className="paper-h3">Sectors</h3>
          <ul className="paper-list">
            <li>Law and professional services</li>
            <li>HR and consulting</li>
            <li>Wellness, beauty and hospitality</li>
            <li>Events and entertainment</li>
            <li>Technology and startups</li>
          </ul>
          <h3 className="paper-h3">Clients include</h3>
          <p className="paper-prose paper-prose--small">{clients.join(', ')}.</p>
        </div>
      </section>

      <section className="paper-cta">
        <h2 className="paper-h2">Tell me what you are launching.</h2>
        <p className="paper-prose">
          Send the brief, the deadline and anything you already have: a logo, a rough sketch, a competitor you like.
          I will come back with scope, timeline and a quote.
        </p>
        <Link href="/about#contact" className="paper-btn">
          Start a design project
        </Link>
      </section>
    </div>
  );
}
