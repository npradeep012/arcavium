import ContactForm from './ContactForm';

/** Contact details + enquiry form. Used on the home page and the contact page. */
export default function ContactSection({ content, site, headingLevel = 'h2', formId = 'contact' }) {
  const c = site.contact;
  const Heading = headingLevel;
  return (
    <section className="section cream" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-info">
          <p className="eyebrow">{content.eyebrow}</p>
          <Heading className="section-title">{content.heading}</Heading>
          <p>{content.text}</p>
          <div className="contact-details">
            <div>
              <span className="detail-label">Visit us</span>
              <address className="detail-value">{c.addressLines.map((l) => <span key={l}>{l}<br /></span>)}</address>
            </div>
            <div>
              <span className="detail-label">Call us</span>
              <a className="detail-value" href={`tel:${c.phoneHref}`}>{c.phone}</a>
            </div>
            <div>
              <span className="detail-label">Write to us</span>
              <a className="detail-value" href={`mailto:${c.email}`}>{c.email}</a>
            </div>
            <div>
              <span className="detail-label">Follow along</span>
              <div className="text-links">
                {site.social.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
              </div>
            </div>
          </div>
        </div>
        <div className="form-card">
          <h3>{content.formHeading}</h3>
          <ContactForm id={formId} mailto={c.email} submitLabel={`${content.submitLabel} ↗`} />
        </div>
      </div>
    </section>
  );
}
