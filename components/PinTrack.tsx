'use client';

import { useEffect, useRef, useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

// A row of cards with a "01 / 05" counter. On wide screens the section pins and
// vertical scrolling slides the row sideways; on phones (or with reduced motion)
// it's a plain swipeable row. `tone` picks the night (code) or day (design) shell.
export default function PinTrack({
  heading,
  total,
  tone = 'night',
  children,
}: {
  heading: React.ReactNode;
  total: number;
  tone?: 'night' | 'day';
  children: React.ReactNode;
}) {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);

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
    <section className={`${tone} wt wt--${tone}`}>
      <div className="wt-head">{heading}</div>
      <div className="wt-pin" ref={pin}>
        <div className="wt-stick">
          <p className="wt-prog" aria-hidden="true">
            <b>{pad(active)}</b> / {pad(total)}
          </p>
          <div className="wt-track" ref={track}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
