import { useState } from 'react';
import ContactForm, { type Field } from './lib/ContactForm';
import { prefersReducedMotion } from './home/useMotion';
import { ContactSection, Shell, Tick } from './site/Shell';
import PageHero from './site/PageHero';
import AccessDemo from './site/AccessDemo';
import Blades from './site/Blades';
import PolicyCheck from './site/PolicyCheck';
import './site/pages.css';

// Small-firm services page: nuvonixlabs.com/services/

const SOURCE_URL = 'https://financial-cents.com/?p=39931';
const FIELDS: Field[] = [
  { key: 'name', label: 'Your Name', placeholder: 'e.g. Jordan Miller' },
  { key: 'email', label: 'Email', placeholder: 'name@yourfirm.com' },
  { key: 'organization', label: 'Business Name', placeholder: 'e.g. Miller Bookkeeping' },
  { key: 'phone', label: 'Phone (Optional)', placeholder: '(765) 555-0123', optional: true },
  { key: 'message', label: 'What Would You Like Help With?', placeholder: 'e.g. We have 8 staff on Microsoft 365 and want to start using Copilot safely.', rows: 4 },
];
const INCLUDED = [
  { t: 'A one-page AI policy', d: 'Which AI tools your staff may use, what client information can and can’t go into them, and who to ask when unsure. In plain English, for your office.' },
  { t: 'A Microsoft 365 permissions check', d: 'We review sharing settings, groups and file access, and fix what we find with your approval.' },
  { t: 'One AI tool, set up safely', d: 'Microsoft 365 Copilot, ChatGPT or Claude, on business accounts with data controls instead of personal logins.' },
  { t: 'One hour of staff training', d: 'Good uses, what to avoid and how to follow the policy, at your office in Greater Lafayette or on a video call.' },
];
const STEPS = [
  { t: 'We talk for 15 minutes', d: 'We learn how your office works, which tools you use and what you want AI to help with. Free, no obligation.' },
  { t: 'We set it up and test it', d: 'Policy draft, permissions review and tool setup, with check-ins so nothing changes without your OK. We try the tool on a few of your real, non-sensitive tasks and show you the results before anything goes live.' },
  { t: 'We train your team and hand it over', d: 'Staff training, a short written summary of what changed, and ongoing support if you want it.' },
];
const SETUP = ['One-page AI policy for your office', 'Microsoft 365 permissions check and fixes', 'One AI tool with business accounts and data controls', 'One-hour staff training', 'A test on your own tasks before anything goes live'];
const SUPPORT = ['Answers when questions come up', 'New AI workflows for your team', 'Policy updates as tools and rules change'];
const MORE = [
  { t: 'AI systems that answer and book', d: 'Our main work: a system that answers calls and texts, books appointments, follows up and brings people back, run for you every month.', href: '../', link: 'See how it works' },
  { t: 'Automations and AI agents', d: 'Take one repetitive job off your team: sorting the inbox and drafting replies, pulling invoices and receipts into your books, or chasing missing client paperwork. Tested on your real tasks before it goes live.' },
  { t: 'New or refreshed websites', d: 'A fast site that works well on phones and is easy to update, with clear service pages and a contact form that reaches your inbox.' },
];

export default function ServicesPage() {
  const [paused, setPaused] = useState(prefersReducedMotion);
  return (
    <Shell
      nav={[{ href: '#included', label: 'What’s Included' }, { href: '#how', label: 'How It Works' }, { href: '#pricing', label: 'Pricing' }, { href: '../', label: 'AI Systems' }]}
      cta={{ href: '#contact', label: 'Book a Call' }}
      paused={paused}
    >
      <PageHero
        badge="For small firms in Indiana"
        title="Use AI at your firm without risking client data"
        sub="We write your AI policy, check who can open what in Microsoft 365, set up one AI tool safely and train your staff."
        actions={(
          <>
            <a href="#contact" className="gx-btn gx-btn-dark">Book a 15-Minute Call</a>
            <a href="#included" className="gx-btn-text">See what&rsquo;s included</a>
          </>
        )}
        paused={paused}
        onTogglePause={() => setPaused((v) => !v)}
      >
        <AccessDemo />
      </PageHero>

      <section className="gx-wrap sp-why" id="why">
        <h2>Your team is already using AI. The rules come later.</h2>
        <div>
          <Blades n={95}>of accounting and bookkeeping firms surveyed use or are exploring AI</Blades>
          <Blades n={13}>of the firms using it have a formal, written AI policy</Blades>
          <p className="sp-source">Source: Financial Cents, <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">State of AI in Accounting &amp; Bookkeeping 2026</a>, a survey of 486 accounting and bookkeeping professionals.</p>
        </div>
      </section>

      <section className="sp-tint" id="included">
        <div className="gx-wrap gx-labs">
          <div className="gx-labs-copy">
            <h2>What&rsquo;s included</h2>
            <dl>{INCLUDED.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
          </div>
          <PolicyCheck />
        </div>
      </section>

      <section className="gx-how is-white" id="how">
        <div className="gx-wrap">
          <h2>Three steps, <br />about two weeks</h2>
          <ol>{STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="gx-wrap gx-plans sp-plans" id="pricing">
        <div className="gx-head">
          <h2>One fixed price, <br />quoted first</h2>
          <p>We quote your setup in writing after a 15-minute call. No work starts until you&rsquo;ve seen the price and said yes.</p>
        </div>
        <div className="gx-plan-grid">
          <div className="gx-plan">
            <h3>AI Policy &amp; Secure Setup</h3>
            <p>Everything your office needs to start using AI safely.</p>
            <ul>{SETUP.map((c) => <li key={c}><Tick />{c}</li>)}</ul>
            <a href="#contact" className="gx-btn gx-btn-dark">Get a quote for setup</a>
          </div>
          <div className="gx-plan gx-plan-full">
            <h3>Ongoing Support</h3>
            <p>Optional, billed monthly, once your setup is done.</p>
            <ul>{SUPPORT.map((c) => <li key={c}><Tick />{c}</li>)}</ul>
            <a href="#contact" className="gx-btn gx-btn-lime">Ask about support</a>
          </div>
        </div>
        <div className="gx-plan-notes">
          <p><strong>Founding clients:</strong> our first two client firms get a reduced price in exchange for honest feedback we can share.</p>
          <p>Software subscriptions, such as Microsoft 365 or Copilot licenses, are billed by the vendor and aren&rsquo;t included.</p>
        </div>
      </section>

      <section className="gx-privacy" id="care">
        <div className="gx-wrap">
          <h2>Careful with your clients&rsquo; information</h2>
          <div>
            <h3>If you prepare tax returns</h3>
            <p>Federal rules (IRC &sect;7216) can require a client&rsquo;s signed consent before tax return information is shared with an AI provider. Our policies keep that data out of AI tools unless your firm has the consent in place.</p>
          </div>
          <div>
            <h3>Where our advice stops</h3>
            <p>We aren&rsquo;t attorneys or CPAs. We flag the question, and your firm and its advisers decide.</p>
          </div>
        </div>
      </section>

      <section className="gx-wrap gx-labs" id="more">
        <div className="gx-labs-copy">
          <h2>Need more than a setup?</h2>
          <p>We build for small businesses of any kind. We scope each project on a free 15-minute call and quote it before any work starts.</p>
        </div>
        <dl>
          {MORE.map((x) => (
            <div key={x.t}><dt>{x.t}</dt><dd>{x.d}{x.href && <> <a href={x.href} className="nx-text-link">{x.link}</a></>}</dd></div>
          ))}
        </dl>
      </section>

      <ContactSection
        title="Let’s set it up right"
        form={(
          <ContactForm
            id="s" fields={FIELDS} source="Small business services inquiry" submit="Request a Call"
            note={<>We&rsquo;ll use this to reply to your request by email or phone. See our <a href="../privacy/" className="nx-text-link">Privacy Policy</a>.</>}
            done={{ title: 'Request Received', text: (name, email) => <>Thanks, {name}. We&rsquo;ll email you at {email} to set up a time.</> }}
            again="Send Another Request"
          />
        )}
      >
        <p>Tell us a little about your office and we&rsquo;ll email you to find a time. We serve Greater Lafayette and Indianapolis, in person or remote.</p>
      </ContactSection>
    </Shell>
  );
}
