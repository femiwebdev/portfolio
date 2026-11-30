import type { Metadata } from 'next';
import KineticHeadline from '@/components/KineticHeadline';
import Reveal from '@/components/Reveal';
import Timeline from '@/components/Timeline';
import ContactForm from '@/components/ContactForm';
import Portrait from '@/components/Portrait';
import Doors from '@/components/Doors';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'About and contact',
  description:
    'A software engineer who designs, and a designer who ships. Services, process, timeline and how to start a project.',
  alternates: { canonical: '/about' },
};

const SERVICES = [
  { h: 'Web design and development', p: 'Responsive sites, web apps and dashboards, designed and shipped by one person in TypeScript, React and Node.' },
  { h: 'Logo and brand identity', p: 'Marks, logotypes, colour and type systems, and the asset pack that keeps them consistent.' },
  { h: 'Social media graphics', p: 'Templated feed and story sets your team can reuse weekly without the look drifting.' },
  { h: 'Flyers and posters', p: 'Print-ready artwork with correct bleed, resolution and colour for local presses.' },
  { h: 'Collateral and mockups', p: 'Merchandise, uniforms, packaging and stationery, presented as photographic mockups for sign-off.' },
  { h: 'Event and campaign design', p: 'One idea carried across flyer, feed, banner and video cut so a campaign reads as one thing.' },
];

const FAQ = [
  {
    q: 'What kind of work do you take on?',
    a: 'Web products end to end, and the brands around them: marketing sites, web apps, dashboards, identities, campaigns and print. I am happiest where engineering and design overlap.',
  },
  {
    q: 'Do you handle both design and development?',
    a: 'Yes, that is the point. I can take a project from a blank file through brand, UX and interface design into a production codebase, without the usual handoff losses between designer and engineer.',
  },
  {
    q: 'How do you price a project?',
    a: 'Fixed price per defined scope, agreed up front. For longer or evolving engagements I work on a weekly rate. Either way you know the number before we start.',
  },
  {
    q: 'What does a typical timeline look like?',
    a: 'A logo or campaign set takes one to two weeks. A focused marketing site takes two to four; a full web app six to twelve. I show working progress every week.',
  },
  {
    q: 'Do I get the source files?',
    a: 'Always. Design work ships with source artwork and every export you need; code ships in your own repository.',
  },
  {
    q: 'Can you work with my existing team?',
    a: 'Yes. I can lead solo or embed with your engineers and designers, match your conventions and house style, and ship alongside the people you already have.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-intro">
        <div className="about-intro-grid">
          <div>
            <p className="eyebrow">about</p>
            <KineticHeadline variant="about">Olagoroye.</KineticHeadline>
            <p className="about-lede">
              I am a software engineer who designs, and a graphic designer who ships. I take products from a blank
              file to something live, fast and well made, owning the engineering and the look. I care about
              typography, performance and getting things out the door.
            </p>
          </div>
          <div className="about-portrait">
            <Portrait />
          </div>
        </div>

        <Reveal className="skills">
          <div>
            <h3>engineering</h3>
            <p>TypeScript, React, Next.js, Node, PostgreSQL, APIs</p>
          </div>
          <div>
            <h3>design</h3>
            <p>Brand identity, UX, type, motion, print, photo retouching</p>
          </div>
          <div>
            <h3>tools</h3>
            <p>Figma, Photoshop, Illustrator, Premiere Pro, Affinity, Canva</p>
          </div>
        </Reveal>
      </section>

      <section className="about-band">
        <Reveal as="h2" className="section-h2">
          What I can take on
        </Reveal>
        <div className="services">
          {SERVICES.map((s) => (
            <div key={s.h} className="service">
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-journey">
        <Reveal as="h2" className="section-h2">
          From my first line
          <br />
          to working with you.
        </Reveal>
        <Timeline />
      </section>

      <section className="about-band">
        <Reveal as="h2" className="section-h2">
          Good to know
        </Reveal>
        <div className="faq">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <span className="faq-x mono" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="faq-a">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h2 className="contact-h2">Let&apos;s talk.</h2>
        <p className="contact-lede">Tell me what you are building or launching. I reply within one working day.</p>
        <div className="contact-grid">
          <div>
            <a href={`mailto:${site.email}`} className="contact-mail">
              {site.email}
            </a>
            <dl className="contact-details">
              <div>
                <dt>Call or WhatsApp</dt>
                <dd>
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>
                      {p.display}
                    </a>
                  ))}
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                    Message on WhatsApp
                  </a>
                </dd>
              </div>
              <div>
                <dt>Elsewhere</dt>
                <dd>
                  {site.socials.map((s) => (
                    <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.location}, working worldwide</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      <Doors />
    </>
  );
}
