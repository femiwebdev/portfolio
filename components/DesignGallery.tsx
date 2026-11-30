'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { DesignCategory, DesignPiece } from '@/content/types';

type Filter = DesignCategory | 'all';

export default function DesignGallery({
  work,
  categories,
}: {
  work: DesignPiece[];
  categories: { key: DesignCategory; label: string; blurb: string }[];
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === 'all' ? work : work.filter((w) => w.category === filter);
  const current = open == null ? null : visible[open];

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i == null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open != null && !dlg.open) dlg.showModal();
    if (open == null && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, step]);

  const counts = (key: Filter) => (key === 'all' ? work.length : work.filter((w) => w.category === key).length);

  return (
    <>
      <div className="dg-filters" role="group" aria-label="Filter work">
        {(['all', ...categories.map((c) => c.key)] as Filter[]).map((key) => {
          const label = key === 'all' ? 'All work' : categories.find((c) => c.key === key)!.label;
          return (
            <button
              key={key}
              type="button"
              className="dg-filter"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label} <span className="dg-count">{counts(key)}</span>
            </button>
          );
        })}
      </div>

      <ul className="dg-grid">
        {visible.map((p, i) => (
          <li key={p.slug} className="dg-item">
            <button type="button" className="dg-card" data-cursor="Open" onClick={() => setOpen(i)} aria-label={`Open ${p.title} for ${p.client}`}>
              <span className={`crop dg-plate${p.contain ? ' dg-plate--contain' : ''}${p.dark ? ' dg-plate--dark' : ''}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 30vw"
                  loading={i < 3 ? 'eager' : 'lazy'}
                />
              </span>
              <span className="dg-caption">
                <span className="dg-client">{p.client}</span>
                <span className="dg-title">{p.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogRef} className="dg-lightbox" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
        {current ? (
          <figure className="dg-lb-figure">
            <div className={`dg-lb-img${current.dark ? ' dg-plate--dark' : ''}`}>
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(max-width: 900px) 94vw, 70vw"
                loading="eager"
                quality={85}
              />
            </div>
            <figcaption className="dg-lb-caption">
              <span className="dg-client">{current.client}</span>
              <span className="dg-lb-title">{current.title}</span>
              <p>{current.note}</p>
              <span className="dg-lb-pos">
                {open! + 1} of {visible.length}
              </span>
              <div className="dg-lb-nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous piece">
                  Previous
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next piece">
                  Next
                </button>
                <button type="button" onClick={close} className="dg-lb-close">
                  Close
                </button>
              </div>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
