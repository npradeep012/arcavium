'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header({ site }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  // Close the mobile menu after navigating
  useEffect(() => { setOpen(false); setSubOpen(false); }, [pathname]);
  useEffect(() => { document.body.classList.toggle('no-scroll', open); }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <div className="top-note">{site.topNote}</div>
      <header className="site-header">
        <div className="wrap header-row">
          <Link className="brand" href="/" aria-label={`${site.legalName} home`}>
            <img src={site.logo} alt={site.legalName} width="194" height="50" />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
          <nav id="site-nav" className={`site-nav${open ? ' open' : ''}`} aria-label="Main navigation">
            <ul>
              {site.nav.map((item) => (
                <li key={item.href} className={item.children ? 'has-sub' : undefined}>
                  <Link
                    href={item.href}
                    className={[item.cta && 'nav-cta', isActive(item.href) && 'active'].filter(Boolean).join(' ') || undefined}
                    aria-current={pathname === item.href ? 'page' : undefined}
                  >
                    {item.label}{item.cta && <span aria-hidden="true"> ↗</span>}
                  </Link>
                  {item.children && (
                    <>
                      <button className="sub-toggle" type="button" aria-label={`Show ${item.label} menu`} aria-expanded={subOpen} onClick={() => setSubOpen(!subOpen)} />
                      <ul className={`sub-menu${subOpen ? ' open' : ''}`}>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} aria-current={pathname === child.href ? 'page' : undefined}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
