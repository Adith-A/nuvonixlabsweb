import React, { useState } from 'react';
import { sendContactEmail, looksAutomated } from './lib/contact';
import Honeypot from './lib/Honeypot';
import logoMark from './assets/logo-mark.png';
import { SITE_CSS } from './siteStyles';

// Home page (nuvonixlabs.com): done-for-you AI front-desk systems for
// high-value local businesses, sold as a setup fee plus a monthly plan.
// Links use relative paths so the page works on the custom domain and
// under a GitHub Pages sub-path.

const EMPTY_FORM = { name: '', email: '', business: '', phone: '', message: '' };

const PAGE_CSS = `
.nx-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}
.nx-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.nx-leak-card {
  background-color: var(--nx-white);
  border: 1px solid var(--nx-border);
  border-left: 4px solid var(--nx-blue);
  border-radius: 10px;
  padding: 22px 22px 20px;
}
.nx-leak-title {
  font-size: 1.02rem;
  font-weight: 800;
  color: var(--nx-navy);
  letter-spacing: -0.01em;
  margin-bottom: 6px;
}
.nx-leak-desc {
  font-size: 0.93rem;
  color: var(--nx-slate);
  line-height: 1.6;
}
.nx-industry-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}
.nx-industry-list li {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  font-size: 0.92rem;
  color: var(--nx-slate);
  line-height: 1.5;
}
.nx-industry-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--nx-green);
}
.nx-steps {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  counter-reset: nxstep;
}
.nx-step {
  counter-increment: nxstep;
  background-color: var(--nx-white);
  border: 1px solid var(--nx-border);
  border-radius: 12px;
  padding: 28px 26px;
}
.nx-step::before {
  content: counter(nxstep);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: var(--nx-navy);
  color: #ffffff;
  font-weight: 800;
  font-size: 0.95rem;
  margin-bottom: 14px;
}
.nx-plans {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
  max-width: 980px;
  margin: 0 auto;
}
.nx-price-card {
  background-color: #ffffff;
  border: 1px solid var(--nx-border);
  border-radius: 14px;
  padding: 36px;
  box-shadow: var(--nx-shadow-md);
  display: flex;
  flex-direction: column;
}
.nx-price-card-featured {
  border: 2px solid var(--nx-navy);
}
.nx-price-tag {
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #ffffff;
  background-color: var(--nx-navy);
  border-radius: 999px;
  padding: 4px 10px;
  margin-bottom: 12px;
}
.nx-price-name {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--nx-navy);
  letter-spacing: -0.02em;
}
.nx-price-for {
  font-size: 0.93rem;
  color: var(--nx-slate);
  line-height: 1.55;
  margin-top: 6px;
}
.nx-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 18px 0 4px;
}
.nx-price-from {
  font-size: 0.9rem;
  color: var(--nx-slate-light);
  font-weight: 600;
}
.nx-price {
  font-size: 2.6rem;
  font-weight: 800;
  color: var(--nx-navy);
  letter-spacing: -0.04em;
  line-height: 1;
}
.nx-price-unit {
  font-size: 0.95rem;
  color: var(--nx-slate-light);
  font-weight: 600;
}
.nx-setup {
  font-size: 0.9rem;
  color: var(--nx-slate);
  margin-bottom: 20px;
}
.nx-check-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 26px;
  flex-grow: 1;
}
.nx-check-list li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 0.95rem;
  color: var(--nx-slate);
  line-height: 1.55;
}
.nx-check-list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--nx-green);
}
.nx-offer {
  max-width: 980px;
  margin: 28px auto 0;
  padding: 14px 18px;
  border-radius: 8px;
  background-color: #ECFDF5;
  border: 1px solid #A7F3D0;
  color: #065F46;
  font-size: 0.93rem;
  line-height: 1.55;
  text-align: center;
}
.nx-fine-print {
  max-width: 980px;
  margin: 16px auto 0;
  font-size: 0.85rem;
  color: var(--nx-slate-light);
  line-height: 1.55;
  text-align: center;
}
.nx-note {
  padding: 24px 28px;
  border-radius: 10px;
  background-color: var(--nx-white);
  border: 1px solid var(--nx-border);
  border-left: 4px solid var(--nx-blue);
}
.nx-note-title {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--nx-navy);
  margin-bottom: 6px;
}
.nx-note p {
  font-size: 0.95rem;
  color: var(--nx-slate);
  line-height: 1.65;
}
.nx-faq {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.nx-faq details {
  background-color: var(--nx-white);
  border: 1px solid var(--nx-border);
  border-radius: 10px;
  padding: 18px 22px;
}
.nx-faq summary {
  cursor: pointer;
  font-weight: 700;
  color: var(--nx-navy);
  font-size: 1rem;
  list-style: none;
}
.nx-faq summary::-webkit-details-marker {
  display: none;
}
.nx-faq summary::after {
  content: '+';
  float: right;
  font-weight: 800;
  color: var(--nx-slate-light);
}
.nx-faq details[open] summary::after {
  content: '\\2212';
}
.nx-faq p {
  margin-top: 10px;
  font-size: 0.95rem;
  color: var(--nx-slate);
  line-height: 1.65;
}
@media (max-width: 1020px) {
  .nx-grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 820px) {
  .nx-grid-2,
  .nx-grid-4,
  .nx-steps,
  .nx-plans {
    grid-template-columns: 1fr;
  }
  .nx-price-card {
    padding: 28px 22px;
  }
  .nx-hero {
    padding: 72px 0 64px;
  }
  .nx-section {
    padding: 72px 0;
  }
}
`;

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const LEAKS = [
  {
    title: 'After-hours calls hit voicemail',
    desc: 'Evenings and weekends are when many people finally make the call. Some hang up on voicemail and call the next name on the list.',
  },
  {
    title: 'Web forms wait hours for a reply',
    desc: 'A request that sits until morning is competing with every other business the person contacted that night.',
  },
  {
    title: 'Leads that don’t book are dropped',
    desc: 'Someone asks about pricing or a consult, doesn’t book on the spot, and nobody follows up.',
  },
  {
    title: 'Past customers go quiet',
    desc: 'Your list of past patients, clients and customers may hold repeat business that nobody has time to reach out to.',
  },
];

const FEATURES = [
  {
    title: 'AI voice receptionist',
    desc: 'Answers calls day or night in your business’s name, and tells callers it’s an AI assistant. Answers common questions, collects the details you need, and transfers to your team when a caller asks for a person.',
    icon: (
      <Svg>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </Svg>
    ),
  },
  {
    title: 'Instant text-back',
    desc: 'Missed calls and new web inquiries get a quick text back, so the conversation starts while the person is still interested.',
    icon: (
      <Svg>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </Svg>
    ),
  },
  {
    title: 'Booking into your calendar',
    desc: 'Offers real open times and books consults, estimates and appointments straight into the calendar you already use.',
    icon: (
      <Svg>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </Svg>
    ),
  },
  {
    title: 'Follow-up until they book',
    desc: 'People who contact you and don’t book get a planned series of texts and emails written in your voice. It stops when they book, reply or opt out.',
    icon: (
      <Svg>
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </Svg>
    ),
  },
  {
    title: 'Reminders and no-show recovery',
    desc: 'Confirmations and reminders before each appointment, and an automatic rebooking message when someone misses one.',
    icon: (
      <Svg>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </Svg>
    ),
  },
  {
    title: 'Past-customer reactivation',
    desc: 'Campaigns inviting past patients, clients or customers back for their next visit, treatment or service. Sent only to people who’ve agreed to get them, with an easy opt-out.',
    icon: (
      <Svg>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Svg>
    ),
  },
];

const INDUSTRIES = [
  {
    title: 'Dental & implant practices',
    points: ['Answers new-patient and implant calls after hours', 'Books consults and cleanings', 'Recalls patients who are overdue'],
  },
  {
    title: 'Plastic surgery & med spas',
    points: ['Replies to consult inquiries in minutes', 'Follows up on people who asked about pricing', 'Brings back past clients for their next treatment'],
  },
  {
    title: 'Injury & law firms',
    points: ['Answers potential-client calls 24/7', 'Collects case basics for your intake team', 'Books consultations, never gives legal advice'],
  },
  {
    title: 'HVAC, roofing & home services',
    points: ['Picks up emergency and after-hours calls', 'Books estimates and service visits', 'Follows up on quotes that haven’t been signed'],
  },
];

const FAQS = [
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
    <div className="nx-app">
      <style>{SITE_CSS + PAGE_CSS}</style>
      <a href="#main" className="nx-skip-link">Skip to main content</a>

      {/* Header */}
      <header className="nx-header">
        <div className="nx-container">
          <div className="nx-header-inner">
            <a href="./" className="nx-brand" aria-label="Nuvonix Labs home">
              <img src={logoMark} alt="" className="nx-logo-img" />
              <span>Nuvonix Labs</span>
            </a>
            <div className="nx-nav-group">
              <nav className="nx-nav-links" aria-label="Primary navigation">
                <a href="#system" className="nx-nav-link">What It Does</a>
                <a href="#industries" className="nx-nav-link">Who It&rsquo;s For</a>
                <a href="#pricing" className="nx-nav-link">Pricing</a>
                <a href="#ai-labs" className="nx-nav-link">For AI Labs</a>
              </nav>
              <a href="#contact" className="nx-btn-primary">Book a Call</a>
            </div>
          </div>
        </div>
      </header>

      <main id="main">

      {/* Hero */}
      <section className="nx-hero" id="hero">
        <div className="nx-container">
          <div className="nx-hero-content">
            <span className="nx-section-kicker">Done-for-you AI systems &middot; Louisville, Southern Indiana &amp; Indianapolis</span>
            <h1 className="nx-hero-title">An AI Front Desk That Answers Calls 24/7, Books Appointments and Follows Up</h1>
            <p className="nx-hero-sub">
              We build and run an AI system for your business: it answers calls and texts 24/7, books appointments straight into your calendar, follows up with people who don&rsquo;t book and reaches out to past customers who&rsquo;ve agreed to hear from you. One setup fee, then a monthly plan, and we run it for you.
            </p>
            <div className="nx-hero-actions">
              <a href="#contact" className="nx-btn-primary" style={{ padding: '13px 28px', fontSize: '0.96rem' }}>
                <span>Book a 15-Minute Call</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="#system" className="nx-btn-secondary" style={{ padding: '12px 26px', fontSize: '0.96rem' }}>
                See What It Does
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Where leads slip away */}
      <section className="nx-section nx-section-surface" id="problem">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">The problem</span>
            <h2 className="nx-section-title">Where High-Value Leads Slip Away</h2>
            <p className="nx-section-sub">
              When one new patient, case or job is worth thousands, a missed call isn&rsquo;t a small thing. These are the four gaps we close.
            </p>
          </div>
          <div className="nx-grid-4">
            {LEAKS.map((item) => (
              <div className="nx-leak-card" key={item.title}>
                <h3 className="nx-leak-title">{item.title}</h3>
                <p className="nx-leak-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What the system does */}
      <section className="nx-section" id="system">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">What it does</span>
            <h2 className="nx-section-title">One System, From First Call to Booked Appointment</h2>
            <p className="nx-section-sub">
              Not a chat box bolted onto your website. A connected system that answers, books, follows up and reports, set up for your business and run by us every month.
            </p>
          </div>
          <div className="nx-grid-3">
            {FEATURES.map((item) => (
              <div className="nx-card" key={item.title}>
                <div className="nx-card-icon">{item.icon}</div>
                <h3 className="nx-card-title">{item.title}</h3>
                <p className="nx-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="nx-section nx-section-surface" id="industries">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Who it&rsquo;s for</span>
            <h2 className="nx-section-title">Built for Businesses Where Every Lead Is Worth Thousands</h2>
          </div>
          <div className="nx-grid-4">
            {INDUSTRIES.map((item) => (
              <div className="nx-card" key={item.title}>
                <h3 className="nx-card-title">{item.title}</h3>
                <ul className="nx-industry-list">
                  {item.points.map((p) => (
                    <li key={p}><CheckIcon /><span>{p}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="nx-section" id="how">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">How it works</span>
            <h2 className="nx-section-title">Live in About Two Weeks</h2>
          </div>
          <ol className="nx-steps">
            <li className="nx-step">
              <h3 className="nx-card-title">15-minute call</h3>
              <p className="nx-card-desc" style={{ marginTop: '8px' }}>
                We look at how new inquiries reach you today (phone, website, forms) and show you where they drop off. Free, no obligation.
              </p>
            </li>
            <li className="nx-step">
              <h3 className="nx-card-title">Build and test</h3>
              <p className="nx-card-desc" style={{ marginTop: '8px' }}>
                We set up the system on your number and calendar, write the scripts with you, and test it on realistic calls before it goes live.
              </p>
            </li>
            <li className="nx-step">
              <h3 className="nx-card-title">We run it every month</h3>
              <p className="nx-card-desc" style={{ marginTop: '8px' }}>
                We monitor conversations, fix what isn&rsquo;t working, add follow-up and reactivation campaigns, and send you a monthly report.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section className="nx-section nx-section-surface" id="pricing">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Pricing</span>
            <h2 className="nx-section-title">A Setup Fee, Then a Monthly Plan</h2>
            <p className="nx-section-sub">Exact pricing depends on call volume and what we connect to. You get a written quote after the first call.</p>
          </div>
          <div className="nx-plans">
            <div className="nx-price-card">
              <div className="nx-price-name">Core System</div>
              <p className="nx-price-for">Cover the calls your team can&rsquo;t get to.</p>
              <div className="nx-price-row">
                <span className="nx-price-from">from</span>
                <span className="nx-price">$1,000</span>
                <span className="nx-price-unit">/ month</span>
              </div>
              <p className="nx-setup">plus a one-time setup from $1,500</p>
              <ul className="nx-check-list">
                <li><CheckIcon /><span>AI voice receptionist, 24/7</span></li>
                <li><CheckIcon /><span>Instant text-back for missed calls and web inquiries</span></li>
                <li><CheckIcon /><span>Booking into your calendar</span></li>
                <li><CheckIcon /><span>Appointment reminders</span></li>
                <li><CheckIcon /><span>Monthly review and tuning</span></li>
              </ul>
              <a href="#contact" className="nx-btn-secondary" style={{ width: '100%', padding: '12px', fontSize: '0.96rem' }}>
                Book a 15-Minute Call
              </a>
            </div>
            <div className="nx-price-card nx-price-card-featured">
              <span className="nx-price-tag">Most complete</span>
              <div className="nx-price-name">Full System</div>
              <p className="nx-price-for">Answer, book, follow up and stay in touch with past customers.</p>
              <div className="nx-price-row">
                <span className="nx-price-from">from</span>
                <span className="nx-price">$1,500</span>
                <span className="nx-price-unit">/ month</span>
              </div>
              <p className="nx-setup">plus a one-time setup from $2,500</p>
              <ul className="nx-check-list">
                <li><CheckIcon /><span>Everything in Core</span></li>
                <li><CheckIcon /><span>Follow-up with people who don&rsquo;t book, until they book or opt out</span></li>
                <li><CheckIcon /><span>No-show recovery and rebooking</span></li>
                <li><CheckIcon /><span>Past-customer reactivation campaigns</span></li>
                <li><CheckIcon /><span>Monthly results report</span></li>
              </ul>
              <a href="#contact" className="nx-btn-primary" style={{ width: '100%', padding: '13px', fontSize: '0.96rem' }}>
                Book a 15-Minute Call
              </a>
            </div>
          </div>
          <div className="nx-offer">
            <strong>Founding clients:</strong> we&rsquo;re taking our first three clients at these starting prices, in exchange for honest feedback we can share.
          </div>
          <p className="nx-fine-print">
            Three-month minimum, then month to month. Phone and AI usage are included up to an agreed monthly volume, set in your quote.
          </p>
        </div>
      </section>

      {/* Privacy notes */}
      <section className="nx-section" id="privacy">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Privacy</span>
            <h2 className="nx-section-title">Careful With Your Customers&rsquo; Information</h2>
          </div>
          <div className="nx-grid-2">
            <div className="nx-note">
              <h3 className="nx-note-title">For medical and dental practices</h3>
              <p>
                Before the system handles any patient information, we sign a HIPAA Business Associate Agreement with your practice and have one in place with each provider that touches that information. It works with contact, scheduling and inquiry details, not treatment notes or charts.
              </p>
            </div>
            <div className="nx-note">
              <h3 className="nx-note-title">For law firms</h3>
              <p>
                The system handles intake only: it collects contact details and case basics for your team and books consultations. It never gives legal advice or promises representation, and your attorneys decide which cases to take.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For AI labs: RL environments and evaluations */}
      <section className="nx-section nx-section-surface" id="ai-labs">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">For AI labs</span>
            <h2 className="nx-section-title">Finance &amp; Accounting RL Environments and Evaluations</h2>
            <p className="nx-section-sub">
              We also build expert-written finance and accounting tasks for teams training and evaluating frontier models: realistic multi-file scenarios, deterministic answer keys and automated graders that score a model against verified ground truth.
            </p>
          </div>
          <div className="nx-grid-3">
            <div className="nx-card">
              <div className="nx-card-icon">
                <Svg>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </Svg>
              </div>
              <h3 className="nx-card-title">Realistic business scenarios</h3>
              <p className="nx-card-desc">Multi-file tasks built from ledgers, contracts and payment data, grounded in the standards a model has to apply, such as ASC 606.</p>
            </div>
            <div className="nx-card">
              <div className="nx-card-icon">
                <Svg>
                  <polyline points="20 6 9 17 4 12" />
                </Svg>
              </div>
              <h3 className="nx-card-title">Deterministic answer keys</h3>
              <p className="nx-card-desc">Step-by-step derivations and exact citations, with integer-cent verification code, so every attempt is graded against verified ground truth.</p>
            </div>
            <div className="nx-card">
              <div className="nx-card-icon">
                <Svg>
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </Svg>
              </div>
              <h3 className="nx-card-title">Graders for RL and evals</h3>
              <p className="nx-card-desc">Binary or rubric scoring formatted for automated training and evaluation harnesses, or for expert human review.</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 36 }}>
            <a href="eval/" className="nx-btn-primary" style={{ padding: '13px 28px', fontSize: '0.96rem' }}>
              See the AI Lab Offer
            </a>
            <a href="https://github.com/Adith-A/nuvonix-accounting-eval-sample" target="_blank" rel="noopener noreferrer" className="nx-btn-secondary" style={{ padding: '12px 26px', fontSize: '0.96rem' }}>
              View the Public Sample on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="nx-section" id="faq">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Questions</span>
            <h2 className="nx-section-title">Common Questions</h2>
          </div>
          <div className="nx-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="nx-section nx-section-surface" id="contact">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Get started</span>
            <h2 className="nx-section-title">Book a 15-Minute Call</h2>
            <p className="nx-section-sub">
              Tell us a little about your business and we&rsquo;ll get back to you to find a time. Serving Louisville, Southern Indiana and Indianapolis, in person or remote. Prefer email? Write to{' '}
              <a href="mailto:contact@nuvonixlabs.com" style={{ color: 'var(--nx-blue)', textDecoration: 'underline', fontWeight: 600 }}>contact@nuvonixlabs.com</a>.
            </p>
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
                  <label htmlFor="h-msg" className="nx-label">What Happens to Your Calls After Hours Today?</label>
                  <textarea id="h-msg" required rows={4} className="nx-textarea" style={{ resize: 'vertical' }}
                    placeholder="e.g. Calls go to voicemail after 5 and on weekends, and web forms get answered the next morning."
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

      {/* Footer */}
      <footer className="nx-footer">
        <div className="nx-container">
          <div className="nx-footer-inner">
            <a href="./" style={{ display: 'flex', alignItems: 'center', gap: '10px' }} aria-label="Nuvonix Labs home">
              <img src={logoMark} alt="" className="nx-footer-logo-img" />
              <strong style={{ color: 'var(--nx-navy)', fontSize: '1.05rem', letterSpacing: '-0.02em' }}>Nuvonix Labs</strong>
            </a>
            <nav className="nx-footer-links" aria-label="Footer navigation">
              <a href="#system" className="nx-footer-link">What It Does</a>
              <a href="#pricing" className="nx-footer-link">Pricing</a>
              <a href="#contact" className="nx-footer-link">Book a Call</a>
              <a href="services/" className="nx-footer-link">AI Policy for Accounting Firms</a>
              <a href="#ai-labs" className="nx-footer-link">RL Environments &amp; Evals for AI Labs</a>
              <a href="privacy/" className="nx-footer-link">Privacy Policy</a>
              <a href="terms/" className="nx-footer-link">Terms of Use</a>
              <a href="accessibility/" className="nx-footer-link">Accessibility</a>
            </nav>
          </div>
          <div className="nx-footer-bottom">
            <span>&copy; 2026 Nuvonix LLC. All rights reserved.</span>
            <span>Direct Email: <a href="mailto:contact@nuvonixlabs.com" style={{ color: 'var(--nx-navy)', fontWeight: 600, textDecoration: 'underline' }}>contact@nuvonixlabs.com</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
