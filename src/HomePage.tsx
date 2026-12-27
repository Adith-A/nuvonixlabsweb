import React, { useEffect, useState } from 'react';
import { sendContactEmail, looksAutomated } from './lib/contact';
import Honeypot from './lib/Honeypot';
import Logo from './Logo';
import { SITE_CSS } from './siteStyles';
import Hero from './home/Hero';
import UseCases from './home/UseCases';
import Night from './home/Night';
import Examples from './home/Examples';
import SiteFooter from './home/SiteFooter';
import { prefersReducedMotion } from './home/useMotion';
import './home/home.css';

// Home page (nuvonixlabs.com): done-for-you AI systems for
// high-value local businesses, sold as a setup fee plus a monthly plan.
// Links use relative paths so the page works on the custom domain and
// under a GitHub Pages sub-path.

const EMPTY_FORM = { name: '', email: '', business: '', phone: '', message: '' };

const STEPS = [
  {
    title: 'We talk for 15 minutes',
    desc: 'We look at how new inquiries reach you today (phone, website, forms) and show you where they drop off. Free, no obligation.',
  },
  {
    title: 'We build it and test it',
    desc: 'We set it up on your number and calendar, write the scripts with you, and test realistic calls before it goes live. We aim to have answering and booking live within two weeks of getting calendar access.',
  },
  {
    title: 'We run it every month',
    desc: 'We monitor conversations, fix what isn\u2019t working, add follow-up and reactivation campaigns, and send you a monthly report.',
  },
];

const CORE = ['AI voice receptionist, 24/7', 'Instant text-back for missed calls and web inquiries', 'Booking into your calendar', 'Appointment reminders', 'Monthly review and tuning'];
const FULL = ['Follow-up with people who don\u2019t book, until they book or opt out', 'No-show recovery and rebooking', 'Past-customer reactivation campaigns', 'Monthly results report'];

const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const FAQS = [
  {
    q: 'How much does it cost?',
    a: 'A one-time setup fee plus a monthly plan. The price depends on your call volume, the tools we connect to and which parts you need, so we quote it after a 15-minute call. You get it in writing before you decide.',
  },
  {
    q: 'What happens when a caller wants to talk to a real person?',
    a: 'During business hours the system transfers the call to your team. After hours it takes the details, tells the caller when to expect a call back, and alerts your staff. You decide the rules.',
  },
  {
    q: 'Do callers know they’re talking to an AI?',
    a: 'Yes. The system says it’s an AI assistant at the start of the call, and says so if the call is recorded. Callers can ask for a person at any point.',
  },
  {
    q: 'Who does it text?',
    a: 'People who contacted your business, and past customers who’ve agreed to get texts from you. Marketing texts include a way to opt out, and we stop when someone does.',
  },
  {
    q: 'Do we have to switch software?',
    a: 'No. We connect to the calendar, phone number and tools you already use wherever we can. If something can’t connect directly, we say so on the first call and show you the workaround before you sign up.',
  },
  {
    q: 'What does it say to callers?',
    a: 'Only what you approve. We write the scripts and answers with you, test them on realistic calls before anything goes live, and review real conversations every month to tighten them up.',
  },
  {
    q: 'Is there a long contract?',
    a: 'Plans run month to month after a three-month minimum, which covers the setup and first round of tuning.',
  },
];

export default function HomePage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paused, setPaused] = useState(prefersReducedMotion);
  const [solid, setSolid] = useState(false);

  // The header is clear over the hero and turns white once it has scrolled by.
  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting), { rootMargin: '-68px 0px 0px 0px' });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (looksAutomated(e.currentTarget as HTMLFormElement)) {
      setSent(true);
      return;
    }
    const name = form.name.trim();
    const email = form.email.trim();
    const business = form.business.trim();
    const message = form.message.trim();
    if (!name || !email || !business || !message) {
      setError('Please fill in your name, email, business name and a short note.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await sendContactEmail({
        name,
        email,
        organization: business,
        phone: form.phone.trim(),
        message,
        source: 'AI systems inquiry (home page)',
      });
      setSent(true);
    } catch (err) {
      console.error('Home page inquiry error:', err);
      setError('Unable to send right now. Please email us directly at contact@nuvonixlabs.com.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nx-app gx">
      <style>{SITE_CSS}</style>
      <a href="#main" className="nx-skip-link">Skip to main content</a>

      <header className={`gx-nav${solid ? ' is-solid' : ''}`}>
        <div className="gx-nav-in">
          <a href="./" className="gx-logo" aria-label="Nuvonix Labs home"><Logo /></a>
          <nav className="gx-links-nav" aria-label="Primary navigation">
            <a href="#system">What It Does</a>
            <a href="#industries">Who It&rsquo;s For</a>
            <a href="#plans">Plans</a>
            <a href="#ai-labs">For AI Labs</a>
          </nav>
          <a href="#contact" className="gx-btn gx-btn-light gx-nav-btn">Book a Call</a>
        </div>
      </header>

      <main id="main">
        <Hero paused={paused} onTogglePause={() => setPaused((v) => !v)} />
        <UseCases paused={paused} />
        <Night />
        <Examples paused={paused} />

        <section className="gx-how" id="how">
          <div className="gx-wrap">
            <h2>One call. <br />Then it&rsquo;s our job.</h2>
            <ol>
              {STEPS.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="gx-wrap gx-plans" id="plans">
          <div className="gx-head">
            <h2>A setup fee, <br />then a monthly plan</h2>
            <p>We quote it after a 15-minute call, based on your call volume, the tools we connect to and which parts you need. You get the price in writing before you decide.</p>
          </div>
          <div className="gx-plan-grid">
            <div className="gx-plan">
              <h3>Core System</h3>
              <p>Answer and book. Covers the calls your team can&rsquo;t get to.</p>
              <ul>{CORE.map((c) => <li key={c}><Tick />{c}</li>)}</ul>
              <a href="#contact" className="gx-btn gx-btn-dark">Get a quote for Core</a>
            </div>
            <div className="gx-plan gx-plan-full">
              <h3>Full System</h3>
              <p>All four jobs: answer, book, follow up and bring back.</p>
              <ul>
                <li><Tick />Everything in Core</li>
                {FULL.map((c) => <li key={c}><Tick />{c}</li>)}
              </ul>
              <a href="#contact" className="gx-btn gx-btn-lime">Get a quote for Full</a>
            </div>
          </div>
          <div className="gx-plan-notes">
            <p><strong>Founding clients:</strong> our first three clients get a reduced setup fee in exchange for honest feedback we can share.</p>
            <p>Three-month minimum, then month to month. Phone and AI usage are included up to an agreed monthly volume, set in your quote.</p>
          </div>
        </section>

        <section className="gx-privacy" id="privacy">
          <div className="gx-wrap">
            <h2>Careful with your customers&rsquo; information</h2>
            <div>
              <h3>Medical and dental practices</h3>
              <p>Before the system handles any patient information, we sign a HIPAA Business Associate Agreement with your practice and have one in place with each provider that touches that information. It works with contact, scheduling and inquiry details, not treatment notes or charts.</p>
            </div>
            <div>
              <h3>Law firms</h3>
              <p>The system handles intake only: it collects contact details and case basics for your team and books consultations. It never gives legal advice or promises representation, and your attorneys decide which cases to take.</p>
            </div>
          </div>
        </section>

        <section className="gx-wrap gx-labs" id="ai-labs">
          <div className="gx-labs-copy">
            <span className="gx-pill-tag"><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg></span>For AI labs</span>
            <h2>Finance and accounting RL environments and evaluations</h2>
            <p>We also build expert-written finance and accounting tasks for teams training and evaluating frontier models: realistic multi-file scenarios, deterministic answer keys and automated graders that score a model against verified ground truth.</p>
            <div className="gx-labs-links">
              <a href="eval/" className="gx-btn gx-btn-dark">See the AI Lab Offer</a>
              <a href="https://github.com/Adith-A/nuvonix-accounting-eval-sample" target="_blank" rel="noopener noreferrer" className="gx-btn gx-btn-line">View the Public Sample on GitHub</a>
            </div>
          </div>
          <dl>
            <div><dt>Realistic business scenarios</dt><dd>Multi-file tasks built from ledgers, contracts and payment data, grounded in the standards a model has to apply, such as ASC 606.</dd></div>
            <div><dt>Deterministic answer keys</dt><dd>Step-by-step derivations and exact citations, with integer-cent verification code, so every attempt is graded against verified ground truth.</dd></div>
            <div><dt>Graders for RL and evals</dt><dd>Binary or rubric scoring formatted for automated training and evaluation harnesses, or for expert human review.</dd></div>
          </dl>
        </section>

        <section className="gx-wrap gx-faq" id="faq">
          <h2>Common questions</h2>
          <div>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="gx-contact" id="contact">
          <div className="gx-wrap">
            <div className="gx-contact-copy">
              <h2>Let&rsquo;s catch the next one</h2>
              <p>
                Tell us a little about your business and we&rsquo;ll get back to you to find 15 minutes. We serve Louisville, Southern Indiana and Indianapolis, in person or remote.
              </p>
              <p>Prefer email? <a href="mailto:contact@nuvonixlabs.com">contact@nuvonixlabs.com</a></p>
            </div>
          <div className="nx-contact-card">
            {sent ? (
              <div className="nx-success-box">
                <h3 className="nx-success-title">Request Received</h3>
                <p className="nx-success-desc">
                  Thanks, <strong>{form.name}</strong>. We&rsquo;ll email you at <strong>{form.email}</strong> to set up a time.
                </p>
                <button
                  type="button"
                  className="nx-btn-primary"
                  onClick={() => {
                    setSent(false);
                    setForm(EMPTY_FORM);
                  }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="nx-form">
                <Honeypot />
                <div className="nx-form-group">
                  <label htmlFor="h-name" className="nx-label">Your Name</label>
                  <input id="h-name" autoComplete="name" type="text" required className="nx-input" placeholder="e.g. Jordan Miller"
                    value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="nx-form-group">
                  <label htmlFor="h-email" className="nx-label">Email</label>
                  <input id="h-email" autoComplete="email" type="email" required className="nx-input" placeholder="name@yourbusiness.com"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="nx-form-group">
                  <label htmlFor="h-business" className="nx-label">Business Name</label>
                  <input id="h-business" autoComplete="organization" type="text" required className="nx-input" placeholder="e.g. Miller Family Dental"
                    value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
                </div>
                <div className="nx-form-group">
                  <label htmlFor="h-phone" className="nx-label">Phone (Optional)</label>
                  <input id="h-phone" autoComplete="tel" type="tel" className="nx-input" placeholder="(502) 555-0123"
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="nx-form-group">
                  <label htmlFor="h-msg" className="nx-label">How Do You Handle New Inquiries Today?</label>
                  <textarea id="h-msg" required rows={4} className="nx-textarea" style={{ resize: 'vertical' }}
                    placeholder="e.g. Calls go to voicemail after 5, and nobody follows up with people who ask about a consult but don&rsquo;t book."
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                {error && (
                  <div role="alert" style={{ padding: '10px 14px', borderRadius: '6px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', fontSize: '0.85rem' }}>
                    {error}
                  </div>
                )}
                <p className="nx-fine-print" style={{ margin: 0 }}>
                  We&rsquo;ll use this to reply to your request by email or phone. See our <a href="privacy/" style={{ color: 'var(--nx-blue)', textDecoration: 'underline' }}>Privacy Policy</a>.
                </p>
                <button type="submit" className="nx-btn-primary" style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }} disabled={loading}>
                  {loading ? 'Sending...' : 'Request a Call'}
                </button>
              </form>
            )}
          </div>
          </div>
        </section>
      </main>

      <SiteFooter paused={paused} />
    </div>
  );
}
