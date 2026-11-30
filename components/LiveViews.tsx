'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Fetched in the browser so pages stay static. Counts each path once per session.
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
      seen = true; // storage blocked: only read, never count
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
