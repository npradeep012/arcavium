import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import styles from './home.module.css';

export default function Gallery({ gallery }) {
  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <p className="eyebrow">{gallery.eyebrow}</p>
            <h2 className="section-title">
              {gallery.headingLines.map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>)}
            </h2>
          </div>
          <p className="section-copy">{gallery.text}</p>
        </div>
        <Lightbox
          items={gallery.items}
          gridClassName={styles.galleryGrid}
          itemClassName={styles.galleryItem}
          captionClassName={styles.galleryCaption}
        />
        <p style={{ marginTop: 34 }}><Link className="text-link" href="/gallery/">View the full gallery <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>
  );
}
