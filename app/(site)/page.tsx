import Image from 'next/image';
import Link from 'next/link';
import LedName from '@/components/LedName';
import LedRepel from '@/components/LedRepel';
import ScrollWords from '@/components/ScrollWords';
import WorkTrack from '@/components/WorkTrack';
import DrewTrack from '@/components/DrewTrack';
import ClientList from '@/components/ClientList';
import { designWork } from '@/content/design';
import { site } from '@/content/site';

export default function HomePage() {
  return (
    <>
      <section className="night hero">
        <h1 className="sr-only">
          {site.name}, software engineer and graphic designer in {site.location}
        </h1>
        <LedName text="Olagoroye" className="hero-led" />
        <LedRepel selector=".hero-led" area=".hero" />

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-claim">An engineer who designs, and a designer who ships.</p>
            <div className="hero-cols">
              <p>I build fast web products in TypeScript, React and Node, and design the brands that live on them.</p>
              <p>
                Based in {site.location}. Identities, campaigns and print for law firms, consultancies and consumer
                brands.
              </p>
            </div>
          </div>

          <figure className="hero-print">
            <Image
              src="/me-night.webp"
              alt="Solomon Olagoroye on a dark sofa, lit from below by a green LED strip"
              width={1086}
              height={1286}
              priority
              sizes="(max-width: 860px) 88vw, 40vw"
            />
          </figure>
        </div>
        <div className="underglow" aria-hidden="true" />
      </section>

      <section className="night facts" aria-label="At a glance">
        <dl className="facts-grid">
          <div>
            <dt>Engineering</dt>
            <dd>TypeScript, React, Next.js, Node, PostgreSQL, prompt engineering</dd>
          </div>
          <div>
            <dt>Design</dt>
            <dd>Identity, campaigns, print, retouching</dd>
          </div>
          <div>
            <dt>Based</dt>
            <dd>{site.location}, working worldwide</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <span className="pulse" aria-hidden="true" /> Taking on new projects
            </dd>
          </div>
        </dl>
        <ScrollWords
          className="statement"
          accent={['both']}
          text="Most teams hire a designer, then an engineer, then spend weeks translating between the two. I do both, so the logo, the campaign and the codebase come from one pair of hands and nothing gets lost in the handoff."
        />
      </section>

      <WorkTrack
        heading={
          <div className="sec-head">
            <h2 className="display-xl">Things I built</h2>
            <Link href="/work" className="sec-link">
              All engineering work
            </Link>
          </div>
        }
      />

      <div className="horizon" aria-hidden="true" />

      <DrewTrack
        heading={
          <div className="sec-head">
            <h2 className="paper-xl">Things I drew</h2>
            <Link href="/design" className="sec-link">
              Full design archive, {designWork.length} pieces
            </Link>
          </div>
        }
      />

      <section className="day drew">
        <div className="colophon">
          <h3 className="colophon-h">Drawn for</h3>
          <ClientList />
        </div>
      </section>
    </>
  );
}
