'use client';

import { useEffect } from 'react';

// Makes the LED sign react to the cursor: dots near the pointer are pushed away,
// glow white while displaced, and spring back. Mouse/pen only; off for touch and
// reduced motion. The loop sleeps whenever every dot is home.
export default function LedRepel({ selector, area }: { selector: string; area: string }) {
  useEffect(() => {
    const svg = document.querySelector<SVGSVGElement>(selector);
    const zone = document.querySelector<HTMLElement>(area);
    if (!svg || !zone || matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;

    const dots = [...svg.querySelectorAll<SVGCircleElement>('.led-on circle')].map((el) => {
      const hx = el.cx.baseVal.value;
      const hy = el.cy.baseVal.value;
      return { el, hx, hy, x: hx, y: hy, vx: 0, vy: 0, hot: false };
    });
    let mx = -1e4;
    let my = -1e4;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const R = 40; // reach, in sign units (dots are 10 apart)
      let moving = false;
      for (const p of dots) {
        let ax = (p.hx - p.x) * 0.08;
        let ay = (p.hy - p.y) * 0.08;
        const dx = p.x - mx;
        const dy = p.y - my;
        const dd = dx * dx + dy * dy;
        if (dd < R * R) {
          const d = Math.sqrt(dd) || 1;
          const f = (1 - d / R) * 3.2;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
        p.vx = (p.vx + ax) * 0.8;
        p.vy = (p.vy + ay) * 0.8;
        p.x += p.vx;
        p.y += p.vy;
        const off = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        if (off < 0.05 && Math.abs(p.vx) + Math.abs(p.vy) < 0.05) {
          p.x = p.hx;
          p.y = p.hy;
          p.vx = p.vy = 0;
        } else moving = true;
        p.el.setAttribute('cx', p.x.toFixed(2));
        p.el.setAttribute('cy', p.y.toFixed(2));
        const hot = off > 2;
        if (hot !== p.hot) {
          p.hot = hot;
          p.el.classList.toggle('is-pushed', hot);
        }
      }
      if (moving || mx > -1e4) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      // pointer position in the sign's own units
      const r = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const k = vb.width / r.width;
      mx = (e.clientX - r.left) * k;
      my = (e.clientY - r.top) * k - (r.height * k - vb.height) / 2;
      wake();
    };

    const onLeave = () => {
      mx = my = -1e4;
      wake();
    };

    zone.addEventListener('pointermove', onMove);
    zone.addEventListener('pointerleave', onLeave);
    return () => {
      zone.removeEventListener('pointermove', onMove);
      zone.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [selector, area]);

  return null;
}
