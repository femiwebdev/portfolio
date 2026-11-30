import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import { site } from '@/content/site';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'About and contact',
  description:
    'Software engineer who designs, and graphic designer who ships, in Abuja. Services, prompt engineering, FAQ and how to start a project.',
  path: '/about',
});

const SERVICES = [
  { h: 'Web design and development', p: 'Responsive sites, web apps and dashboards, designed and shipped by one person in TypeScript, React and Node.' },
  { h: 'AI features and prompt engineering', p: 'Prompts, structured output and evaluation that make LLM features dependable, built into your product rather than bolted on.' },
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
    <div className="day about">
      <section className="about-intro">
        <figure className="crop about-photo">
          <Image
            src="/me.webp"
            alt="Solomon Olagoroye in a green t-shirt and clear glasses, seated on a dark sofa"
            width={1086}
            height={1286}
            priority
            sizes="(max-width: 860px) 88vw, 34vw"
          />
        </figure>
        <div className="about-copy">
          <p className="kicker">About</p>
          <h1 className="paper-xxl">Solomon Olagoroye Oluwafemi</h1>
          <p className="about-lede">
            I am a software engineer who designs, and a graphic designer who ships. I take products from a blank file to
            something live, fast and well made, owning the engineering and the look.
          </p>
          <dl className="about-skills">
            <div>
              <dt>Engineering</dt>
              <dd>TypeScript, React, Next.js, Node, PostgreSQL, APIs</dd>
            </div>
            <div>
              <dt>AI</dt>
              <dd>Prompt engineering, LLM features, structured output, evaluation</dd>
            </div>
            <div>
              <dt>Design</dt>
              <dd>Brand identity, UX, type, motion, print, photo retouching</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>Figma, Photoshop, Illustrator, Premiere Pro, Affinity, Canva</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="paper-band">
        <h2 className="paper-l">What I can take on</h2>
        <ul className="services">
          {SERVICES.map((s) => (
            <li key={s.h}>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="paper-band">
        <h2 className="paper-l">Good to know</h2>
        <div className="faq">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="paper-band contact">
        <div>
          <h2 className="paper-xl">Let&apos;s talk.</h2>
          <p className="prose">Tell me what you are building or launching. I reply within one working day.</p>
          <dl className="contact-details">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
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
              <dd className="social-row">
                {site.socials.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={s.label}>
                    <Icon name={s.icon} size={18} />
                    <span>{s.label}</span>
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
        <div className="crop form-frame">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
