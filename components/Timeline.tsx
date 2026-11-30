'use client';

import { useEffect, useRef } from 'react';

type Mile = { frac: number; year: string; text: string; side: 'up' | 'down' };

// The road so far. Matches the prototype's MILES array verbatim.
const MILES: Mile[] = [
  { frac: 0.02, year: '2017', text: 'Wrote my first line of code', side: 'down' },
  { frac: 0.22, year: '2019', text: 'Computer science degree', side: 'down' },
  { frac: 0.42, year: '2021', text: 'Junior engineer at a startup', side: 'up' },
  { frac: 0.6, year: '2023', text: 'Senior full-stack engineer', side: 'down' },
  { frac: 0.8, year: '2024', text: 'Shipped The Relevant Woman', side: 'up' },
  { frac: 0.99, year: '2026', text: 'Working with you :)', side: 'down' },
];

const ROAD =
  'M120,120 H820 A130,130 0 0 1 820,380 H180 A130,130 0 0 0 180,640 H880';
const NS = 'http://www.w3.org/2000/svg';

/**
 * A self-driving timeline: as the SVG scrolls through the viewport, a mint
 * trail draws itself along the road and a marker rides the head of it,
 * lighting up each milestone as it passes. Pure DOM/SVG writes on a rAF —
 * never React state — so it stays outside the render cycle like the rest of
 * the motion system. Honours reduced motion by snapping fully drawn.
 */
export default function Timeline() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const trail = svg.querySelector<SVGPathElement>('#tlTrail');
    const marker = svg.querySelector<SVGGElement>('#tlMarker');
    const nodesG = svg.querySelector<SVGGElement>('#tlNodes');
    if (!trail || !marker || !nodesG) return;

    const len = trail.getTotalLength();

    // build milestone nodes once
    nodesG.innerHTML = '';
    const built = MILES.map((m) => {
      const pt = trail.getPointAtLength(len * Math.min(0.999, m.frac));
      const g = document.createElementNS(NS, 'g');
      g.style.transition = 'opacity .4s ease';
      g.style.opacity = '0.28';

      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', String(pt.x));
      dot.setAttribute('cy', String(pt.y));
      dot.setAttribute('r', '9');
      dot.setAttribute('fill', '#07090A');
      dot.setAttribute('stroke', '#FF5A3C');
      dot.setAttribute('stroke-width', '5');
      dot.style.transition = 'fill .4s ease, stroke .4s ease';
      g.appendChild(dot);

      const off = m.side === 'up' ? -1 : 1;
      const ty = pt.y + off * 54;

      const yr = document.createElementNS(NS, 'text');
      yr.setAttribute('x', String(pt.x));
      yr.setAttribute('y', String(ty));
      yr.setAttribute('text-anchor', 'middle');
      yr.setAttribute('fill', '#5CFFD2');
      yr.setAttribute('font-family', "'Roboto Flex'");
      yr.setAttribute('font-size', '28');
      yr.setAttribute('font-weight', '800');
      yr.textContent = m.year;
      g.appendChild(yr);

      const tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', String(pt.x));
      tx.setAttribute('y', String(ty + 26));
      tx.setAttribute('text-anchor', 'middle');
      tx.setAttribute('fill', '#F2EDE3');
      tx.setAttribute('font-family', "'Public Sans'");
      tx.setAttribute('font-size', '17');
      tx.textContent = m.text;
      g.appendChild(tx);

      nodesG.appendChild(g);
      return { frac: m.frac, g, dot };
    });

    const reduced = () => document.body.dataset.motion === 'off';

    let raf = 0;
    const tick = () => {
      const r = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: enters as the svg rises into the lower 82% of the viewport
      let p = (vh * 0.82 - r.top) / (r.height * 0.62);
      p = Math.max(0, Math.min(1, p));
      if (reduced()) p = 1;

      trail.style.strokeDashoffset = (1000 * (1 - p)).toFixed(1);
      const pt = trail.getPointAtLength(len * Math.max(0.001, p));
      marker.setAttribute('transform', `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`);

      built.forEach((m) => {
        const on = p >= m.frac - 0.006;
        m.g.style.opacity = on ? '1' : '0.28';
        m.dot.setAttribute('fill', on ? '#5CFFD2' : '#07090A');
        m.dot.setAttribute('stroke', on ? '#5CFFD2' : '#FF5A3C');
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg ref={svgRef} viewBox="0 0 1000 760" className="tl-wrap" aria-hidden="true">
      <path
        d={ROAD}
        fill="none"
        stroke="rgba(255,90,60,.2)"
        strokeWidth="54"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        id="tlTrail"
        d={ROAD}
        fill="none"
        stroke="#2BE8AE"
        strokeWidth="54"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1000}
        strokeDasharray={1000}
        strokeDashoffset={1000}
      />
      <path
        d={ROAD}
        fill="none"
        stroke="rgba(7,9,10,.5)"
        strokeWidth="3"
        strokeDasharray="2 16"
        strokeLinecap="round"
      />
      <g id="tlNodes" />
      <g id="tlMarker" transform="translate(120,120)">
        <circle r="26" fill="#5CFFD2" opacity="0.16" />
        <circle r="11" fill="#5CFFD2" stroke="#07090A" strokeWidth="3" />
      </g>
    </svg>
  );
}
