'use client';

import { useEffect, useRef } from 'react';
import { clients } from '@/content/design';

// Big names split by slashes. Each name lights up as it scrolls past the lower
// quarter of the screen and dims again on the way back up. Without JS (or with
// reduced motion) every name is simply lit.
export default function ClientList() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    list.classList.add('is-scrolly');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // only dim names that went back below the line, not ones scrolled off the top
          if (e.isIntersecting) e.target.classList.add('is-lit');
          else if (e.boundingClientRect.top > 0) e.target.classList.remove('is-lit');
        }
      },
      { rootMargin: '0px 0px -28% 0px' },
    );
    list.querySelectorAll('.cl-name').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <p className="cl-list" ref={ref}>
      {clients.map((c, i) => {
        // Sporting Grotesque's & looks like an X, and the display face is no better
        const name = c.name.replace(/ & /g, ' and ');
        const host = c.url ? new URL(c.url).hostname.replace(/^www\./, '') : null;
        const dot = host ? host.indexOf('.') : -1;
        return (
          <span key={c.name} className="cl-item">
            {c.url && host ? (
              <a className="cl-name" href={c.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
                {name}
                <sup className="cl-url">
                  {host.slice(0, dot)}
                  <span className="cl-tld">{host.slice(dot)}</span> ↗
                </sup>
              </a>
            ) : (
              <span className="cl-name">{name}</span>
            )}
            {i < clients.length - 1 && (
              <span className="cl-sep" aria-hidden="true">
                {' / '}
              </span>
            )}
          </span>
        );
      })}
    </p>
  );
}
