'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { projects } from '@/content/entries';
import { site } from '@/content/site';

const pad = (n: number) => String(n).padStart(2, '0');

// Engineering projects as a row of cards. On wide screens the section pins and
// vertical scrolling slides the row sideways; on phones (or with reduced motion)
// it's a plain swipeable row. Hovering a card fills it with LED green.
export default function WorkTrack({ heading }: { heading: React.ReactNode }) {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const total = projects.length + 1; // + the GitHub card

  useEffect(() => {
    const sec = pin.current;
    const row = track.current;
    if (!sec || !row) return;
    const wide = matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    let travel = 0;
    let raf = 0;

    const cards = () => [...row.children] as HTMLElement[];

    const measure = () => {
      // pinned, the row stops scrolling itself and overflows visibly, so scrollWidth is the full run
      sec.classList.toggle('is-pinned', wide.matches);
      travel = wide.matches ? Math.max(0, row.scrollWidth - row.clientWidth) : 0;
      if (!travel) {
        sec.classList.remove('is-pinned');
        row.style.transform = '';
      }
      sec.style.setProperty('--travel', `${travel}px`);
      update();
    };

    const update = () => {
      raf = 0;
      let x = row.scrollLeft;
      if (travel) {
        const r = sec.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / travel));
        x = p * travel;
        row.style.transform = `translate3d(${-x}px,0,0)`;
      }
      // the counter follows whichever card's left edge has passed the first third
      const edge = row.clientWidth / 3;
      let n = 1;
      cards().forEach((c, i) => {
        if (c.offsetLeft - x <= edge) n = i + 1;
      });
      setActive(n);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    wide.addEventListener('change', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    row.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ro.disconnect();
      wide.removeEventListener('change', measure);
      window.removeEventListener('scroll', onScroll);
      row.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="night wt">
      <div className="wt-head">{heading}</div>
      <div className="wt-pin" ref={pin}>
        <div className="wt-stick">
          <p className="wt-prog" aria-hidden="true">
            <b>{pad(active)}</b> / {pad(total)}
          </p>
          <div className="wt-track" ref={track}>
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
                <span className="wt-ttl">
                  More case studies are being written up. The code is public in the meantime.
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
