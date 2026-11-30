'use client';

import { useEffect, useRef, useState } from 'react';

const DURATION = 1500;
const SESSION_KEY = 'oso:intro-played';

/**
 * The OSO boot intro. Plays once per browser session (it used to run on every
 * full page load, and was mounted twice), never for reduced-motion visitors,
 * and is skippable. Progress is pushed to CSS vars; styling stays in CSS.
 */
export default function Preloader() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const rafRef = useRef(0);
  const rootRef = useRef<HTMLElement>(null);

  const finish = () => {
    cancelAnimationFrame(rafRef.current);
    setLeaving(true);
    document.body.style.overflow = '';
    document.documentElement.classList.remove('lenis-stopped');
    document.body.classList.remove('preloader-active');
    window.setTimeout(() => setActive(false), 620);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let played = false;
    try {
      played = sessionStorage.getItem(SESSION_KEY) === '1';
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      played = true;
    }
    if (reduced || played) return;

    setActive(true);
    document.documentElement.classList.add('lenis-stopped');
    document.body.classList.add('preloader-active');
    document.body.style.overflow = 'hidden';

    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - t0) / DURATION) * 100));
      setProgress(p);
      const root = rootRef.current;
      if (root) {
        root.style.setProperty('--progress', String(p));
        root.style.setProperty('--ease', String(p / 100));
      }
      if (p >= 100) {
        finish();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  if (!active) return null;

  return (
    <section ref={rootRef} aria-hidden="true" className="preloader" data-leaving={leaving || undefined}>
      <div className="mono preloader-kicker">code + craft</div>
      <div className="preloader-word">
        <span className="preloader-letter">O</span>
        <span className="preloader-letter preloader-letter--s">S</span>
        <span className="preloader-letter">O</span>
      </div>
      <div className="preloader-bar">
        <div className="preloader-bar-fill" />
      </div>
      <div className="preloader-count">
        <span className="preloader-count-num">{String(progress).padStart(3, '0')}</span>
        <span className="mono preloader-count-unit">/ 100</span>
      </div>
      <button type="button" onClick={finish} className="mono preloader-skip">
        skip intro
      </button>
    </section>
  );
}
