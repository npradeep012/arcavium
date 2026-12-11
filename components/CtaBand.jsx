import Link from 'next/link';

export default function CtaBand({ eyebrow, heading, text, href = '/contact-us/', label = 'Request a quote' }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-row">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="section-title">{heading}</h2>
          {text && <p>{text}</p>}
        </div>
        <Link className="button" href={href}>{label} <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
