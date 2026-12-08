import Link from 'next/link';
import { navLinks, site } from '@/content/site';
import LiveViews from './LiveViews';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-call">
        <p className="foot-kicker">Got something to build or launch?</p>
        <a href={`mailto:${site.email}`} className="foot-mail" data-cursor="Write">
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
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="foot-social">
            <Icon name="whatsapp" size={16} />
            Chat on WhatsApp
          </a>
        </div>
        <div>
          <h2 className="foot-h">Elsewhere</h2>
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer me" className="foot-social">
              <Icon name={s.icon} size={16} />
              {s.label}
            </a>
          ))}
        </div>
        <nav aria-label="Footer">
          <h2 className="foot-h">Menu</h2>
          <Link href="/">Home</Link>
          {navLinks
            .filter((l) => l.footer !== false)
            .map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          <Link href="/about#contact">Contact</Link>
        </nav>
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
