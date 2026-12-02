'use client';

import { useEffect, useRef } from 'react';

// A paragraph whose words light up one by one as it scrolls up the screen, and dim
// again on the way back. Words in `accent` light up green. Without JS, or with
// reduced motion, the whole paragraph is simply lit.
export default function ScrollWords({
  text,
  accent = [],
  className = '',
}: {
  text: string;
  accent?: string[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const spans = [...el.querySelectorAll<HTMLElement>('.sw-w')];
    let lit = -1;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the top crosses 80% of the screen, done when the bottom reaches 45%
      const start = vh * 0.8;
      const end = vh * 0.45;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const n = Math.round(p * spans.length);
      if (n === lit) return;
      lit = n;
      spans.forEach((s, i) => s.classList.toggle('is-on', i < n));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    el.classList.add('is-scrolly');
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const isAccent = (w: string) => accent.includes(w.replace(/[^\p{L}\p{N}']/gu, '').toLowerCase());

  return (
    <p className={`sw ${className}`} ref={ref}>
      {words.map((w, i) => (
        <span key={i}>
          <span className={`sw-w${isAccent(w) ? ' sw-a' : ''}`}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
