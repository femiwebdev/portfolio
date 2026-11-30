'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/work', label: 'Code' },
  { href: '/design', label: 'Design' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Writing' },
  { href: '/speed', label: 'Speed' },
];

export default function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <Link href="/" className="nav-brand" aria-label="Home">
          OSO<span className="dot">.</span>
        </Link>
        <div className="nav-links">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
              data-active={isActive(l.href)}
              aria-current={isActive(l.href) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/about#contact" className="nav-cta">
            Hire me
          </Link>
        </div>
      </div>
    </nav>
  );
}
