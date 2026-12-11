'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './home.module.css';

const pad = (n) => String(n).padStart(2, '0');

export default function Hero({ hero }) {
  const [active, setActive] = useState(0);
  const total = hero.slides.length;
  const go = (d) => setActive((i) => (i + d + total) % total);
  const slide = hero.slides[active];

  return (
    <section className={styles.hero} aria-label="Welcome to Arcavium">
      <div className={`wrap ${styles.heroGrid}`}>
        <div className={styles.heroMedia}>
          {hero.slides.map((s, i) => (
            <img
              key={s.image}
              className={`${styles.heroImage}${i === active ? ` ${styles.active}` : ''}`}
              src={s.image}
              alt={i === active ? s.alt : ''}
              aria-hidden={i !== active}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
          <span className="image-tag">
            {pad(active + 1)} <span aria-hidden="true">/</span> {pad(total)} &nbsp;—&nbsp; {hero.indexLabel}
          </span>
        </div>

        <div className={styles.heroContent}>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 aria-live="polite">{slide.title}</h1>
          <p>{hero.text}</p>
          <div className={styles.heroActions}>
            <Link className="button" href={hero.primary.href}>
              {hero.primary.label} <span aria-hidden="true">↗</span>
            </Link>
            <a className="text-link" href={hero.secondary.href}>
              {hero.secondary.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className={styles.heroControls} aria-label="Hero slideshow controls">
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m12.5 4-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(1)}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7.5 4 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
