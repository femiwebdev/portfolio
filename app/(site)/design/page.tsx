import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DesignGallery from '@/components/DesignGallery';
import DesignIntro from '@/components/DesignIntro';
import { brandCases, categories, designWork, clients } from '@/content/design';
import { site } from '@/content/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Graphic design',
  description:
    'Brand identities, campaign graphics and print collateral for law firms, consultancies and consumer brands in Nigeria.',
  path: '/design',
});

const PROCESS = [
  {
    h: 'A short call',
    p: 'We agree the brief, the deadline and where the work has to live: print, signage, feed or site.',
  },
  { h: 'Two or three directions', p: 'Distinct routes, not variations on one idea, each shown on a real surface.' },
  { h: 'Refinement', p: 'One direction, tightened until it holds up at favicon size and on a shopfront.' },
  { h: 'Final files', p: 'Print-ready and screen-ready exports plus the source artwork, so nothing is locked to me.' },
];

// "Let's put your brand to work": three ways to hire me for design.
const WAYS = [
  {
    kicker: 'A clear start',
    h: 'Brand identity',
    tag: 'A mark people remember. Files your team can use.',
    p: 'Logo, colour and type for a new business or a tired one. Two or three distinct directions, one refined until it works on a favicon, a uniform and a signboard, then delivered with print and screen files plus the source artwork.',
    cta: 'Start an identity',
  },
  {
    kicker: 'Week after week',
    h: 'Campaigns and social',
    tag: 'Show up on the days that matter, in one recognisable style.',
    p: 'National days, launches, recruitment drives and the weekly posts in between. I set up a house style and reusable templates, then design the campaigns that need more than a template.',
    cta: 'Plan a campaign',
  },
  {
    kicker: 'Designed and built',
    h: 'Brand and website',
    tag: 'The identity and the site, from the same pair of hands.',
    p: 'Because I am also a software engineer, the brand I design is the brand that ships. One brief, one person, a fast website that looks exactly like the logo it was drawn for.',
    cta: 'Brief a brand and site',
  },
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

      <section className="paper-band bc" aria-labelledby="bc-h">
        <div className="bc-head">
          <p className="kicker">Brand decisions in practice</p>
          <h2 className="paper-xl" id="bc-h">
            The commercial thinking behind the <mark>brand work.</mark>
          </h2>
          <p className="prose">
            Every brief starts with what the business needs: more trust, more applicants, more people walking in. These
            are the decisions that followed, and where they ended up.
          </p>
        </div>
        <ul className="bc-grid">
          {brandCases.map((c) => (
            <li key={c.client} className="bc-card">
              <h3 className="bc-client">{c.client}</h3>
              <div className={`bc-plates bc-plates--${c.pieces.length}`}>
                {c.pieces.map((slug) => {
                  const d = designWork.find((w) => w.slug === slug);
                  if (!d) return null;
                  return (
                    <span
                      key={slug}
                      className={`bc-plate${d.contain ? ' bc-plate--contain' : ''}${d.dark ? ' is-dark' : ''}`}
                    >
                      <Image
                        src={d.src}
                        alt={d.alt}
                        width={d.width}
                        height={d.height}
                        sizes="(max-width: 860px) 90vw, 30vw"
                      />
                    </span>
                  );
                })}
              </div>
              <dl className="bc-facts">
                <div>
                  <dt>The commercial opportunity</dt>
                  <dd>{c.opportunity}</dd>
                </div>
                <div>
                  <dt>The brand decisions</dt>
                  <dd>{c.decisions}</dd>
                </div>
                <div>
                  <dt>Put into practice</dt>
                  <dd>{c.practice}</dd>
                </div>
              </dl>
              {c.url && (
                <a className="bc-link" href={c.url} target="_blank" rel="noopener noreferrer">
                  Visit {new URL(c.url).hostname} ↗
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <DesignIntro />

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
                <li key={c.name}>{c.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="paper-band ways" aria-labelledby="ways-h">
        <div className="ways-head">
          <h2 className="paper-xxl" id="ways-h">
            Let’s put your brand to work.
          </h2>
          <p className="prose">
            We start with what you need the brand to do for the business, then agree the kind of help that fits: a
            single identity, an ongoing campaign calendar, or the brand and the website together.
          </p>
        </div>
        <p className="ways-intro">Three ways I can help your brand earn its keep.</p>
        <ol className="ways-grid">
          {WAYS.map((w, i) => (
            <li key={w.h} className="ways-card crop">
              <span className="ways-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="ways-kicker">{w.kicker}</span>
              <h3 className="ways-h">{w.h}</h3>
              <p className="ways-tag">{w.tag}</p>
              <p className="ways-p">{w.p}</p>
              <Link href="/about#contact" className="btn btn--ink ways-cta">
                {w.cta}
              </Link>
            </li>
          ))}
        </ol>
        <p className="ways-alt">
          Not sure which?{' '}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Send me a WhatsApp message
          </a>{' '}
          with the brief and the deadline, and I will tell you.
        </p>
      </section>
    </div>
  );
}
