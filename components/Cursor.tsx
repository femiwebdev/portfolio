'use client';

import { useEffect, useRef } from 'react';

// Trailing dot that grows into a labelled disc over [data-cursor] elements.
// Position is written to the DOM on rAF, not React state, to avoid re-renders.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || still.matches) return;

    const label = el.querySelector('span')!;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    let shown = false;

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        x = tx;
        y = ty;
        shown = true;
        el.dataset.on = 'true';
      }
      const target = e.target instanceof Element ? e.target : null;
      const hit = target?.closest<HTMLElement>('[data-cursor]');
      el.dataset.day = String(Boolean(target?.closest('.day')));
      if (hit) {
        label.textContent = hit.dataset.cursor ?? '';
        el.dataset.big = 'true';
      } else if (el.dataset.big === 'true') {
        el.dataset.big = 'false';
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      el.dataset.on = 'false';
      shown = false;
    };
    const onDown = () => (el.dataset.press = 'true');
    const onUp = () => (el.dataset.press = 'false');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true" data-on="false" data-big="false" data-day="false">
      <span />
    </div>
  );
}
