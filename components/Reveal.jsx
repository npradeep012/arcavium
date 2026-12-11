'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const SELECTOR = '.section-head, .product-card, .benefit, .detail, .stamp-visual, .feature-intro';

/**
 * Fades sections in as they scroll into view. Re-runs on every client-side navigation.
 * Fail-safe: elements already on screen are never hidden, and everything is shown
 * after a short delay even if IntersectionObserver never fires.
 */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const show = (el) => el.classList.add('in');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px' });

    const targets = [];
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.classList.contains('in')) return; // already revealed
      if (el.getBoundingClientRect().top < window.innerHeight) { show(el); return; } // already on screen
      // Note: elements may already carry .reveal from a previous run (React runs effects
      // twice in development), so they are observed again rather than skipped.
      el.classList.add('reveal');
      targets.push(el);
      io.observe(el);
    });

    const fallback = setTimeout(() => targets.forEach(show), 3000);
    return () => { io.disconnect(); clearTimeout(fallback); };
  }, [pathname]);
  return null;
}
