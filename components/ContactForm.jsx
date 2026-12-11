'use client';

import { useState } from 'react';

// Where the form posts. Default: /contact.php (public/contact.php, runs on GoDaddy's PHP).
// Override with NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. a Next.js API route or Formspree URL).
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '/contact.php';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { firstName: '', surname: '', email: '', phone: '', message: '', website: '' };

export default function ContactForm({ id, mailto, className = 'contact-form', submitLabel = 'Submit' }) {
  const [values, setValues] = useState(EMPTY);
  const [invalid, setInvalid] = useState({});
  const [status, setStatus] = useState({ text: '', error: false });
  const [sending, setSending] = useState(false);

  const set = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  function mailtoFallback(d) {
    const subject = `Website enquiry from ${d.firstName} ${d.surname}`.trim();
    const body = `Name: ${d.firstName} ${d.surname}\nEmail: ${d.email}\nPhone: ${d.phone}\n\n${d.message}`;
    window.location.href = `mailto:${mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus({ text: 'Your email app has been opened with your message. Please press send.', error: false });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
    const bad = { firstName: !d.firstName, email: !EMAIL_RE.test(d.email) };
    setInvalid(bad);
    if (bad.firstName || bad.email) {
      setStatus({ text: 'Please fill in your first name and a valid email address.', error: true });
      return;
    }
    setSending(true);
    setStatus({ text: 'Sending…', error: false });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(d),
      });
      if (!(res.headers.get('content-type') || '').includes('application/json')) throw new Error('no-api');
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus({ text: (json.errors || ['Something went wrong.']).join(' '), error: true });
      } else {
        setValues(EMPTY);
        setStatus({ text: 'Thanks for submitting!', error: false });
      }
    } catch {
      // No backend available (e.g. local preview): hand off to the visitor's email app
      mailtoFallback(d);
    } finally {
      setSending(false);
    }
  }

  const field = (name, label, props = {}) => (
    <div className={`field${invalid[name] ? ' invalid' : ''}${props.full ? ' full' : ''}`}>
      <label htmlFor={`cf-${name}-${id}`}>{label}</label>
      {props.textarea
        ? <textarea id={`cf-${name}-${id}`} name={name} rows={4} maxLength={4000} value={values[name]} onChange={set} />
        : <input id={`cf-${name}-${id}`} name={name} type={props.type || 'text'} autoComplete={props.auto} maxLength={props.max || 80} value={values[name]} onChange={set} />}
    </div>
  );

  return (
    <form className={className} onSubmit={onSubmit} noValidate>
      {field('firstName', 'First name *', { auto: 'given-name' })}
      {field('surname', 'Surname', { auto: 'family-name' })}
      {field('email', 'Email address *', { type: 'email', auto: 'email', max: 160 })}
      {field('phone', 'Phone number', { type: 'tel', auto: 'tel', max: 40 })}
      {field('message', 'Message', { textarea: true, full: true })}
      <div className="hp" aria-hidden="true">
        <label>Website <input name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set} /></label>
      </div>
      <div className="form-actions full">
        <button className="button" type="submit" disabled={sending}>{submitLabel}</button>
        <p className={`form-status${status.error ? ' error' : ''}`} role="status" aria-live="polite">{status.text}</p>
      </div>
    </form>
  );
}
