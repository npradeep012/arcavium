import Link from 'next/link';
import { getProducts } from '@/lib/content';

export default function Footer({ site }) {
  const { contact } = site;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <span className="footer-brand-name">ARCAVIUM</span>
          <p>{site.tagline}.</p>
          <div className="text-links">
            {site.social.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
          </div>
        </div>
        <div>
          <h4>Visit us</h4>
          <address>{contact.addressLines.map((l) => <span key={l}>{l}<br /></span>)}</address>
          <h4 style={{ marginTop: 26 }}>Get in touch</h4>
          <p><a href={`tel:${contact.phoneHref}`}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </div>
        <div>
          <h4>Our stones</h4>
          <ul>{getProducts().map((p) => <li key={p.slug}><Link href={`/products/${p.slug}/`}>{p.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>{site.nav.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        </div>
      </div>
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
        <nav className="footer-nav" aria-label="Footer navigation">
          {site.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
