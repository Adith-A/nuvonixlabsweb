import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { CONTACT_EMAIL, looksAutomated, sendContactEmail, VisitorError, visitorMessage } from './contact';
import Honeypot from './Honeypot';

// The one contact form, used on every page that has one.

type Key = 'name' | 'email' | 'organization' | 'phone' | 'message';
export type Field = { key: Key; label: string; placeholder: string; optional?: boolean; rows?: number };

const TYPE: Record<Key, { type: string; autoComplete?: string; max: number }> = {
  name: { type: 'text', autoComplete: 'name', max: 128 },
  email: { type: 'email', autoComplete: 'email', max: 254 },
  organization: { type: 'text', autoComplete: 'organization', max: 128 },
  phone: { type: 'tel', autoComplete: 'tel', max: 40 },
  message: { type: 'text', max: 4000 },
};
const EMPTY: Record<Key, string> = { name: '', email: '', organization: '', phone: '', message: '' };

export const EmailLink = ({ className }: { className?: string }) => (
  <a href={`mailto:${CONTACT_EMAIL}`} className={className ?? 'nx-text-link'}>{CONTACT_EMAIL}</a>
);

export default function ContactForm({ id, fields, source, submit, note, done, again, onAgain }: {
  id: string;
  fields: Field[];
  /** Shown in the subject line of the email we get. */
  source: string;
  submit: string;
  note?: ReactNode;
  done: { title: string; text: (name: ReactNode, email: ReactNode) => ReactNode };
  again: string;
  onAgain?: () => void;
}) {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<{ text: string; mail?: boolean } | null>(null);
  // Until the page's code is running, a plain browser submit would put the
  // message in the address bar, so the button waits for it.
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => setReady(true), []);
  // The form is much taller than the thank-you box, so bring that into view.
  useEffect(() => {
    if (state !== 'sent') return;
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: 'center' });
  }, [state]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return;
    if (looksAutomated(e.currentTarget)) {
      setState('sent');
      return;
    }
    const empty = fields.find((f) => !f.optional && !form[f.key].trim());
    if (empty) {
      setError({ text: `Please fill in \u201c${empty.label}\u201d.` });
      document.getElementById(`${id}-${empty.key}`)?.focus();
      return;
    }
    busy.current = true;
    setError(null);
    setState('sending');
    try {
      await sendContactEmail({ ...form, source });
      setState('sent');
    } catch (err) {
      console.error('Contact form:', err);
      setError({ text: visitorMessage(err), mail: !(err instanceof VisitorError) });
      setState('idle');
    } finally {
      busy.current = false;
    }
  };

  if (state === 'sent') {
    return (
      <div className="nx-success-box" ref={box} tabIndex={-1} role="status">
        <h3 className="nx-success-title">{done.title}</h3>
        <p className="nx-success-desc">{done.text(<strong>{form.name.trim()}</strong>, <strong>{form.email.trim()}</strong>)}</p>
        <button type="button" className="nx-btn-primary" onClick={() => { setForm(EMPTY); setState('idle'); onAgain?.(); }}>{again}</button>
      </div>
    );
  }

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(source)}&body=${encodeURIComponent(form.message.slice(0, 1500))}`;
  return (
    <form onSubmit={onSubmit} className="nx-form">
      <Honeypot />
      {fields.map((f) => {
        const t = TYPE[f.key];
        const common = {
          id: `${id}-${f.key}`, required: !f.optional, maxLength: t.max, placeholder: f.placeholder, autoComplete: t.autoComplete, value: form[f.key],
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { const v = e.target.value; setForm((old) => ({ ...old, [f.key]: v })); },
        };
        return (
          <div className="nx-form-group" key={f.key}>
            <label htmlFor={common.id} className="nx-label">{f.label}</label>
            {f.rows ? <textarea {...common} rows={f.rows} className="nx-textarea" /> : <input {...common} type={t.type} className="nx-input" />}
          </div>
        );
      })}
      {error && (
        <div role="alert" className="nx-form-error">{error.text}{error.mail && <> <a href={mailto}>Email {CONTACT_EMAIL}</a></>}</div>
      )}
      <noscript><p className="nx-form-error">This form needs JavaScript. You can email us at <EmailLink /> instead.</p></noscript>
      {note && <p className="nx-fine-print">{note}</p>}
      <button type="submit" className="nx-btn-primary nx-form-submit" disabled={!ready || state === 'sending'}>
        {state === 'sending' ? 'Sending...' : submit}
      </button>
    </form>
  );
}
