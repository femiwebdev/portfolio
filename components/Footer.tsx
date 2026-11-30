import Link from 'next/link';
import { site } from '@/content/site';
import LiveViews from './LiveViews';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-call">
        <p className="foot-kicker">Got something to build or launch?</p>
        <a href={`mailto:${site.email}`} className="foot-mail">
          Say hello
        </a>
      </div>

      <div className="foot-grid">
        <div>
          <h2 className="foot-h">Write</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div>
          <h2 className="foot-h">Call or WhatsApp</h2>
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`}>
              {p.display}
            </a>
          ))}
        </div>
        <div>
          <h2 className="foot-h">Elsewhere</h2>
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
        <div>
          <h2 className="foot-h">Site</h2>
          <Link href="/speed">Test your connection</Link>
          <Link href="/blog">Writing</Link>
        </div>
      </div>

      <div className="foot-base">
        <span>
          {site.name}, {site.location}
        </span>
        <span className="foot-base-r">
          <LiveViews />
          <span>© {new Date().getFullYear()}</span>
        </span>
      </div>
    </footer>
  );
}
