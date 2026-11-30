'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Footer view counter. Runs client-side against /api/views so every page can
 * stay statically rendered (the old footer read Supabase on the server, which
 * made the whole site dynamic). Each path counts once per browser session.
 */
export default function LiveViews() {
  const pathname = usePathname();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const key = `oso:seen:${pathname}`;
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(key));
      if (!seen) sessionStorage.setItem(key, '1');
    } catch {
      seen = true; // storage blocked: read only, never inflate
    }

    const ctrl = new AbortController();
    fetch('/api/views', { method: seen ? 'GET' : 'POST', signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { views?: number | null } | null) => {
        if (typeof d?.views === 'number') setViews(d.views);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [pathname]);

  if (views == null) return null;
  return <span>{views.toLocaleString()} visits</span>;
}
