'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/work', label: 'Code' },
  { href: '/design', label: 'Design' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Writing' },
];

// mix-blend-mode: difference keeps one nav readable on both black and paper.
export default function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 160);
          last = y;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav className="nav" aria-label="Primary" data-hidden={hidden} onFocusCapture={() => setHidden(false)}>
      <Link href="/" className="nav-brand" aria-current={pathname === '/' ? 'page' : undefined}>
        Femi Olagoroye
      </Link>
      <div className="nav-links">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="nav-link" aria-current={isActive(l.href) ? 'page' : undefined}>
            {l.label}
          </Link>
        ))}
        <Link href="/about#contact" className="nav-link nav-cta">
          Contact
        </Link>
      </div>
    </nav>
  );
}
