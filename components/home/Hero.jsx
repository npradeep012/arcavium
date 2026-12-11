'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './home.module.css';

const INTERVAL = 6000; // ms each slide stays on screen
const pad = (n) => String(n).padStart(2, '0');

export default function Hero({ hero }) {
  const total = hero.slides.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps on every change to restart the timer + progress bar
  const touchX = useRef(null);

  const go = useCallback((d) => {
    setActive((i) => (i + d + total) % total);
    setCycle((c) => c + 1);
  }, [total]);

  // Respect "reduce motion": no autoplay, no zoom
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Pause while the tab is hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Autoplay
  const autoplay = !paused && !reduced && total > 1;
  useEffect(() => {
    if (!autoplay) return undefined;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [autoplay, cycle, go]);

  // Swipe on touch screens
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const slide = hero.slides[active];

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Welcome to Arcavium"
      /* Pause on mouse hover only: on touch screens a tap must not stop autoplay */
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPaused(true); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setPaused(document.hidden); }}
    >
      <div className={`wrap ${styles.heroGrid}`}>
        <div className={styles.heroMedia} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {hero.slides.map((s, i) => (
            <img
              key={s.image}
              className={`${styles.heroImage}${i === active ? ` ${styles.active}` : ''}${reduced ? '' : ` ${styles.zoom}`}`}
              src={s.image}
              alt={i === active ? s.alt : ''}
              aria-hidden={i !== active}
              loading={i === 0 ? 'eager' : 'lazy'}
              draggable="false"
            />
          ))}

          <div className={styles.heroControls}>
            <button type="button" aria-label="Previous slide" onClick={() => go(-1)}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m12.5 4-6 6 6 6" /></svg>
            </button>
            <button type="button" aria-label="Next slide" onClick={() => go(1)}>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7.5 4 6 6-6 6" /></svg>
            </button>
          </div>

          <span className={`image-tag ${styles.heroTag}`}>
            {pad(active + 1)} <span aria-hidden="true">/</span> {pad(total)}<span className={styles.tagLabel}> &nbsp;—&nbsp; {hero.indexLabel}</span>
            {autoplay && (
              <span
                key={cycle}
                className={styles.progress}
                style={{ animationDuration: `${INTERVAL}ms` }}
                aria-hidden="true"
              />
            )}
          </span>
        </div>

        <div className={styles.heroContent}>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 key={active} className={styles.heroTitle} aria-live="polite">{slide.title}</h1>
          <p>{hero.text}</p>
          <div className={styles.heroActions}>
            <Link className="button" href={hero.primary.href}>
              {hero.primary.label} <span aria-hidden="true">↗</span>
            </Link>
            <a className="text-link" href={hero.secondary.href}>
              {hero.secondary.label} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className={styles.dots} aria-label="Choose slide">
            {hero.slides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                aria-current={i === active ? 'true' : undefined}
                aria-label={`Slide ${i + 1}: ${s.title}`}
                className={i === active ? styles.dotActive : undefined}
                onClick={() => { setActive(i); setCycle((c) => c + 1); }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
