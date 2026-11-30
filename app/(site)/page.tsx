import Image from 'next/image';
import Link from 'next/link';
import KineticHeadline from '@/components/KineticHeadline';
import Doors from '@/components/Doors';
import { projects } from '@/content/entries';
import { designWork, clients } from '@/content/design';
import { site } from '@/content/site';

const featuredDesign = ['democracy-day', 'titans-chamber', 'girls-night']
  .map((s) => designWork.find((d) => d.slug === s)!)
  .filter(Boolean);

export default function HomePage() {
  return (
    <div className="page-enter home">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">software engineer and graphic designer, {site.location}</p>
          <h1 className="sr-only">{site.name}</h1>
          <KineticHeadline variant="hero" hoverable>
            Olagoroye
          </KineticHeadline>
          <div className="home-hero-sub" aria-hidden="true">
            S. Oluwafemi
          </div>
          <p className="home-hero-lede">
            I build fast web products and design the brands that live on them. Logo, campaign, codebase:
            one person, no handoff.
          </p>
          <div className="home-hero-cta">
            <Link href="/work" className="btn-solid">
              See the code
            </Link>
            <Link href="/design" className="btn-ghost">
              See the design
            </Link>
          </div>
        </div>

        <figure className="home-portrait">
          <Image
            src="/me.webp"
            alt="Solomon Olagoroye Oluwafemi in a green t-shirt and clear glasses, seated on a dark sofa lit green from below"
            width={1086}
            height={1286}
            priority
            sizes="(max-width: 900px) 80vw, 34vw"
          />
          <figcaption className="mono">available for projects, {new Date().getFullYear()}</figcaption>
        </figure>
        <div className="underglow" aria-hidden="true" />
      </section>

      <section className="lenses" aria-label="Two kinds of work">
        <article className="lens lens--code">
          <header className="lens-head">
            <KineticHeadline variant="lens">Code</KineticHeadline>
            <p>Web apps, platforms and dashboards in TypeScript, React and Node, shipped end to end.</p>
          </header>
          <ul className="lens-list">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="lens-row">
                  <span className="lens-row-title">{p.title}</span>
                  <span className="lens-row-meta">{p.result}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/work" className="lens-more">
            {projects.length === 1 ? 'Read the case study' : `All ${projects.length} projects`}
          </Link>
        </article>

        <article className="lens lens--design">
          <header className="lens-head">
            <h2 className="lens-serif">Design</h2>
            <p>Brand identities, campaigns and print for law firms, consultancies and consumer brands.</p>
          </header>
          <div className="lens-thumbs">
            {featuredDesign.map((d) => (
              <Link key={d.slug} href="/design" className={`lens-thumb${d.contain ? ' lens-thumb--contain' : ''}`}>
                <Image src={d.src} alt={d.alt} width={d.width} height={d.height} sizes="(max-width: 900px) 30vw, 14vw" />
              </Link>
            ))}
          </div>
          <Link href="/design" className="lens-more">
            All {designWork.length} pieces
          </Link>
        </article>
      </section>

      <section className="clients" aria-label="Selected clients">
        <span className="clients-label">Trusted by</span>
        <ul>
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <Doors />
    </div>
  );
}
