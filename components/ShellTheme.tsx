'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Two lenses, one site: the engineering pages sit in the dark kinetic shell,
 * the design gallery switches to the warm "paper" shell from the old graphic
 * design site. The shell is set on <body> so the page background, nav and
 * footer all follow.
 */
export default function ShellTheme() {
  const pathname = usePathname();

  useEffect(() => {
    const paper = pathname === '/design' || pathname.startsWith('/design/');
    document.body.dataset.shell = paper ? 'paper' : 'dark';
  }, [pathname]);

  return null;
}
