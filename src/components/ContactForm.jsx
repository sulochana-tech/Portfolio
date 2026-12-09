import { useState } from 'react';
import { Send } from 'lucide-react';
import { profile } from '../data/site.js';

const initial = { name: '', email: '', message: '', company: '' }; // `company` is a honeypot

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const update = (event) => setValues((v) => ({ ...v, [event.target.name]: event.target.value }));

  async function submit(event) {
    event.preventDefault();
    if (values.company) return; // bots fill the hidden field

    // 1) Hosted form backend (Formspree-compatible), if configured.
    if (profile.formEndpoint) {
      setStatus({ state: 'sending', message: 'Sending...' });
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues(initial);
        setStatus({ state: 'success', message: 'Thanks, your message was sent. I will reply soon.' });
      } catch {
        setStatus({ state: 'error', message: 'Your message could not be sent. Please try again or use LinkedIn.' });
      }
      return;
    }

    // 2) No backend: open the visitor's mail app with the message prefilled.
    if (profile.email) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ state: 'success', message: 'Your email app should open with the message ready to send.' });
      return;
    }

    // 3) Nothing configured yet.
    setStatus({ state: 'error', message: 'The form is not connected yet. Please message me on LinkedIn instead.' });
  }

  return (
    <form className="form" onSubmit={submit} noValidate={false}>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required value={values.name} onChange={update} />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required value={values.email} onChange={update} />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows="5" required minLength="10" value={values.message} onChange={update} />
      </div>
      <div className="field-hidden" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex="-1" autoComplete="off" value={values.company} onChange={update} />
      </div>
      <div className="form-footer">
        <button className="button" type="submit" disabled={status.state === 'sending'}>
          Send message <Send size={16} aria-hidden="true" />
        </button>
        <p className={`form-status is-${status.state}`} role="status" aria-live="polite">{status.message}</p>
      </div>
    </form>
  );
}
