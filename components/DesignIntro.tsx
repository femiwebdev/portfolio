'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { designWork } from '@/content/design';

const DECK = ['democracy-day', 'titans-chamber', 'girls-night', 'spa-tote', 'ovip-2026', 'slice-effect']
  .map((s) => designWork.find((d) => d.slug === s))
  .filter((d) => d !== undefined);

// A tilt per card so the stack looks dealt by hand, not lined up.
const TILT = [-2.2, 1.6, -1.1, 2.4, -1.8, 1.2];

// Text scrolls on the left while a deck of work sits pinned on the right; as you
// scroll, the top card is thrown off and the next one comes forward.
export default function DesignIntro() {
  const root = useRef<HTMLElement>(null);
  const deck = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = root.current;
    const box = deck.current;
    if (!sec || !box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = [...box.querySelectorAll<HTMLElement>('.fi-card')];
    let raf = 0;

    const narrow = matchMedia('(max-width: 860px)');

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let p: number;
      if (narrow.matches) {
        // phones: the deck isn't pinned, so shuffle while the deck itself crosses the screen
        const r = box.getBoundingClientRect();
        p = (vh * 0.85 - r.bottom) / (vh * 0.85 - r.height * 0.2);
      } else {
        // 0 when the section's top reaches the top third, 1 when its bottom leaves the screen
        const r = sec.getBoundingClientRect();
        p = (vh / 3 - r.top) / (r.height - vh * 0.66);
      }
      p = Math.min(1, Math.max(0, p));
      const at = p * (cards.length - 1); // the last card stays
      cards.forEach((c, i) => {
        const o = i - at; // < 0: already thrown, 0: on top, > 0: waiting underneath
        const t = TILT[i % TILT.length];
        if (o < 0) {
          const k = Math.min(1, -o);
          c.style.transform = `translate3d(${-k * 18}%, ${-k * 115}%, 0) rotate(${t - k * 14}deg)`;
          // fade early so a half-thrown card doesn't sit ghosted over the next one
          c.style.opacity = String(Math.max(0, 1 - k * 2.5));
        } else {
          const d = Math.min(o, 3);
          c.style.transform = `translate3d(${d * 3.2}%, ${d * 2.2}%, 0) rotate(${t * (1 - Math.min(o, 1) * 0.3)}deg) scale(${1 - d * 0.045})`;
          c.style.opacity = o > 3 ? '0' : '1';
        }
        c.style.zIndex = String(cards.length - i);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    box.classList.add('is-live');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="paper-band fi" ref={root} aria-labelledby="fi-h">
      <div className="fi-text">
        <div className="fi-block">
          <h2 className="fi-h" id="fi-h">
            Hi, I’m <mark>Femi</mark>
          </h2>
          <p className="prose">
            I design for businesses that need to be taken seriously: <strong>law firms</strong>,{' '}
            <strong>HR consultancies</strong>, spas and salons, and the people whose names are on the door. Most of it
            is for firms in <strong>Abuja</strong>, where a brand has to work on a WhatsApp status, a court notice board
            and a shopfront in the same week.
          </p>
          <p className="prose">
            I am also a software engineer, so the identity I draw is the one that ends up on your website,{' '}
            <strong>pixel for pixel</strong>, with nothing lost between a designer and a developer.
          </p>
        </div>

        <blockquote className="fi-quote">
          “A logo is only finished when it works at favicon size and on a shopfront.”
        </blockquote>

        <div className="fi-block">
          <p className="prose">
            Every piece starts with what the business needs it to do: fill an internship cohort, make a new spa look
            established, keep a firm visible on the days the country is talking. The look comes after that, and it has
            to survive <strong>print, signage and a phone screen</strong>.
          </p>
          <ul className="fi-checks">
            <li>Your brand reads at a glance.</li>
            <li>It holds up in print and on a phone.</li>
            <li>Your team gets files they can reuse.</li>
            <li>Your website matches your logo.</li>
          </ul>
        </div>
      </div>

      <div className="fi-pin">
        <div className="fi-deck" ref={deck} role="img" aria-label="A stack of Femi’s design work">
          {DECK.map((d, i) => (
            <div
              key={d.slug}
              className={`fi-card${d.contain ? ' fi-card--contain' : ''}${d.dark ? ' is-dark' : ''}`}
              style={{ transform: `rotate(${TILT[i]}deg)`, zIndex: DECK.length - i }}
            >
              <Image src={d.src} alt="" width={d.width} height={d.height} sizes="(max-width: 860px) 80vw, 36vw" />
              <span className="fi-cap">
                {d.client} · {d.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
