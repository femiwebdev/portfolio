import Link from 'next/link';

// Words double as navigation. Hovering thickens and widens the letterform via
// the variable axes (see .door in globals.css).
export default function Doors() {
  return (
    <nav className="doors" aria-label="More pages">
      <span className="doors-label">keep going</span>
      <Link href="/work" className="door">
        code,
      </Link>
      <Link href="/design" className="door">
        design,
      </Link>
      <Link href="/blog" className="door">
        writing,
      </Link>
      <Link href="/about#contact" className="door door--accent">
        say&nbsp;hello.
      </Link>
    </nav>
  );
}
