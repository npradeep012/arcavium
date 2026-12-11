import Link from 'next/link';

/**
 * Hero block for inner pages, in the same style as the home hero.
 * crumbs: [{ label, href }] - optional breadcrumb trail (last item = current page)
 */
export default function PageHero({ eyebrow, heading, text, image, imageAlt = '', tag, crumbs, actions }) {
  return (
    <section className="page-hero">
      <div className={`wrap page-hero-grid${image ? '' : ' no-media'}`}>
        <div className="page-hero-copy">
          {crumbs && (
            <ol className="breadcrumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <li key={c.label}>{i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          )}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{heading}</h1>
          {text && <p>{text}</p>}
          {actions && <div className="hero-actions">{actions}</div>}
        </div>
        {image && (
          <div className="page-hero-media">
            <img src={image} alt={imageAlt} />
            {tag && <span className="image-tag">{tag}</span>}
          </div>
        )}
      </div>
    </section>
  );
}
