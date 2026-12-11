'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * A grid of clickable images that open in a full-screen lightbox.
 * items: [{ src, caption, alt }]
 * Class names are passed in so each page can style its own grid:
 *   masonry (gallery):   gridClassName="masonry"      itemClassName="masonry-item" captionClassName="caption"
 *   variants (products): gridClassName="variant-grid" itemClassName="variant"
 */
export default function Lightbox({ items, gridClassName = 'masonry', itemClassName = 'masonry-item', captionClassName = 'caption' }) {
  const [index, setIndex] = useState(-1);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const open = index >= 0;

  const close = useCallback(() => {
    setIndex(-1);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d) => setIndex((x) => (x + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('no-scroll');
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('no-scroll'); };
  }, [open, close, step]);

  const show = (n) => (e) => { e.preventDefault(); lastFocus.current = e.currentTarget; setIndex(n); };
  const current = open ? items[index] : null;

  return (
    <>
      <div className={gridClassName}>
        {items.map((it, n) => (
          <a key={it.src + n} href={it.src} className={itemClassName} onClick={show(n)}>
            <img src={it.src} alt={it.alt || it.caption || 'Arcavium natural stone'} loading="lazy" />
            {it.caption && <span className={captionClassName}>{it.caption}</span>}
          </a>
        ))}
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && close()}>
          <button ref={closeRef} className="lb-close" type="button" aria-label="Close" onClick={close}>&times;</button>
          {items.length > 1 && <button className="lb-prev" type="button" aria-label="Previous image" onClick={() => step(-1)}>&#8249;</button>}
          <figure>
            <img src={current.src} alt={current.alt || current.caption || ''} />
            {current.caption && <figcaption>{current.caption}</figcaption>}
          </figure>
          {items.length > 1 && <button className="lb-next" type="button" aria-label="Next image" onClick={() => step(1)}>&#8250;</button>}
        </div>
      )}
    </>
  );
}
