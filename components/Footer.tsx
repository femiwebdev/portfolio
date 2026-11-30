import Link from 'next/link';
import { site } from '@/content/site';
import LiveViews from './LiveViews';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-head">
        <span>{site.name}</span>
        <span className="site-footer-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </span>
      </div>
      <div className="site-footer-live">
        <span>
          {site.location}. Built with Next.js, set in Roboto Flex and Cormorant.{' '}
          <Link href="/speed">Test your connection</Link>.
        </span>
        <span className="site-footer-count">
          <LiveViews /> <span>© {new Date().getFullYear()}</span>
        </span>
      </div>
    </footer>
  );
}
