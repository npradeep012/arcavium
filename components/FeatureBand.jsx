const pad = (n) => String(n).padStart(2, '0');

/** Dark section with numbered benefits (the home page "Arcavium difference" style). */
export default function FeatureBand({ eyebrow, heading, text, items, closing, id }) {
  const cols = items.length % 4 === 0 ? '' : items.length % 3 === 0 || items.length < 4 ? ' cols-3' : items.length === 5 ? ' cols-5' : '';
  return (
    <section className="section dark on-dark" id={id}>
      <div className="wrap">
        <div className="feature-intro">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="section-title">{heading}</h2>
          </div>
          {text && <p>{text}</p>}
        </div>
        <div className={`benefit-grid${cols}`}>
          {items.map((item, i) => (
            <article key={item.title} className="benefit">
              <span className="benefit-number">{pad(i + 1)}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        {closing && <p className="feature-foot">{closing}</p>}
      </div>
    </section>
  );
}
