import { useRef, type ReactNode } from 'react';
import ContactForm, { EmailLink, type Field } from './lib/ContactForm';
import Logo from './Logo';
import { SITE_CSS } from './siteStyles';

const FIELDS: Field[] = [
  { key: 'name', label: 'Your Name', placeholder: 'e.g. Alex Morgan' },
  { key: 'email', label: 'Work Email', placeholder: 'name@company.com' },
  { key: 'organization', label: 'Organization / AI Lab (Optional)', placeholder: 'e.g. Enterprise AI Team', optional: true },
  { key: 'message', label: 'Message / Project Details', placeholder: 'Tell us what finance or accounting evaluation scope you\u2019re looking for...', rows: 4 },
];
const NOTE = <>We&rsquo;ll use this to reply to your message. See our <a href="../privacy/" className="nx-text-link">Privacy Policy</a>.</>;
const DONE = {
  title: 'Message Received',
  text: (name: ReactNode, email: ReactNode) => <>Thank you, {name}. Your message has been sent to the Nuvonix Labs team. We will reply to {email} shortly.</>,
};

export default function App() {
  // Contact Modal State
  const modal = useRef<HTMLDialogElement>(null);
  const openContact = () => modal.current?.showModal();

  return (
    <div className="nx-app">
      {/* =========================================================================
          FLUID, ULTRA-SMOOTH LIGHT-MODE STYLESHEET
         ========================================================================= */}
      <style>{SITE_CSS}</style>
      <a href="#main" className="nx-skip-link">Skip to main content</a>

      {/* =========================================================================
          1. HEADER (CLEAN STICKY NAV)
         ========================================================================= */}
      <header className="nx-header">
        <div className="nx-container">
          <div className="nx-header-inner">
            {/* Logo */}
            <a href="../" className="nx-brand" aria-label="Nuvonix Labs Home">
              <Logo />
            </a>

            {/* Navigation links & Functional Contact Us Button */}
            <div className="nx-nav-group">
              <nav className="nx-nav-links" aria-label="Primary navigation">
                <a href="#overview" className="nx-nav-link">What We Build</a>
                <a href="../" className="nx-nav-link">AI Systems for Businesses</a>
                <a
                  href="https://github.com/Adith-A/nuvonix-accounting-eval-sample"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nx-nav-link"
                >
                  GitHub Sample
                </a>
              </nav>

              {/* Working Contact Us CTA */}
              <button
                type="button"
                className="nx-btn-primary"
                onClick={openContact}
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main">

      {/* =========================================================================
          2. HERO SECTION (NO FAKE BUBBLE / GROUNDED COPY)
         ========================================================================= */}
      <section className="nx-hero" id="hero">
        <div className="nx-container">
          <div className="nx-hero-content">
            <h1 className="nx-hero-title">
              Expert-Written Finance &amp; Accounting Tasks for Frontier AI
            </h1>

            <p className="nx-hero-sub">
              Nuvonix Labs builds expert-written finance and accounting tasks with answer keys and grading rubrics, for teams training and evaluating AI. We're taking early projects now.
            </p>

            <div className="nx-hero-actions">
              {/* Primary Contact Us Button */}
              <button
                type="button"
                className="nx-btn-primary"
                style={{ padding: '13px 28px', fontSize: '0.96rem' }}
                onClick={openContact}
              >
                <span>Contact Us</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              {/* GitHub Link */}
              <a
                href="https://github.com/Adith-A/nuvonix-accounting-eval-sample"
                target="_blank"
                rel="noopener noreferrer"
                className="nx-btn-secondary"
                style={{ padding: '12px 26px', fontSize: '0.96rem' }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>View GitHub Sample</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WHAT WE BUILD (THREE CORE PILLARS)
         ========================================================================= */}
      <section className="nx-section nx-section-surface" id="overview">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Core Deliverables</span>
            <h2 className="nx-section-title">Rigorous Evaluation for High-Stakes Finance</h2>
            <p className="nx-section-sub">
              Generalist benchmarks fail to catch domain nuances in accounting standards and financial calculations. We develop deterministic tasks with complete verification keys.
            </p>
          </div>

          <div className="nx-grid-3">
            {/* Pillar 1 */}
            <div className="nx-card">
              <div className="nx-card-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <h3 className="nx-card-title">Realistic Business Scenarios</h3>
              <p className="nx-card-desc">
                Multi-file tasks built from realistic ledgers, contracts and payment data, grounded in the accounting standards models need to apply, such as ASC 606.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="nx-card">
              <div className="nx-card-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="nx-card-title">Deterministic Answer Keys</h3>
              <p className="nx-card-desc">
                Step-by-step mathematical derivations and exact codification citations so model evaluations are graded against verified ground truth rather than guesswork.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="nx-card">
              <div className="nx-card-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3 className="nx-card-title">Clear Grading Rubrics</h3>
              <p className="nx-card-desc">
                Deterministic scoring criteria and deduction guidelines formatted for automated model scoring harnesses or expert human evaluation workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PUBLIC BENCHMARK GITHUB BANNER & TERMINAL VERIFIER
         ========================================================================= */}
      <section className="nx-section">
        <div className="nx-container">
          <div className="nx-banner">
            <div className="nx-banner-content">
              <h3 className="nx-banner-title">Inspect Our Public Accounting Evaluation Sample</h3>
              <p className="nx-banner-desc">
                We make evaluation reference samples publicly inspectable. Review our multi-file accounting data structures, integer-cent verification code, and sample test cases directly on GitHub.
              </p>
            </div>
            <a
              href="https://github.com/Adith-A/nuvonix-accounting-eval-sample"
              target="_blank"
              rel="noopener noreferrer"
              className="nx-btn-primary"
            >
              <span>Explore on GitHub</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17l9.2-9.2M17 17V8H8" />
              </svg>
            </a>
          </div>

          {/* Clean Light-Mode Terminal Block for High Technical Polish */}
          <div className="nx-terminal-box">
            <div className="nx-terminal-header">
              <div className="nx-terminal-dots">
                <span className="nx-terminal-dot" style={{ backgroundColor: '#EF4444' }} />
                <span className="nx-terminal-dot" style={{ backgroundColor: '#F59E0B' }} />
                <span className="nx-terminal-dot" style={{ backgroundColor: '#10B981' }} />
              </div>
              <span style={{ fontSize: '0.78rem', color: '#94A3B8', fontFamily: 'var(--nx-font-mono)' }}>
                bash &mdash; nuvonix-eval-sample
              </span>
            </div>
            <div className="nx-terminal-code" tabIndex={0} role="region" aria-label="Sample command-line output">
              <div><span className="nx-code-dim">$</span> git clone https://github.com/Adith-A/nuvonix-accounting-eval-sample.git</div>
              <div><span className="nx-code-dim">$</span> cd nuvonix-accounting-eval-sample</div>
              <div><span className="nx-code-dim">$</span> python3 verify.py submissions/gold_pass_submission.json</div>
              {/* Lines below are copied from verify.py's real output for the gold submission. */}
              <div style={{ marginTop: '8px' }}><span className="nx-code-cyan">NUVONIX ACCOUNTING EVAL HARNESS</span> | engine: nuvonix_gl_state_verifier_v1</div>
              <div>Task <span className="nx-code-green">NUV-DE-102</span> | grading policy: BINARY_ALL_OR_NOTHING | period end: 2026-09-30</div>
              <div><span className="nx-code-dim">&hellip; journal-entry balance audit, recomputed ledger, assertion table &hellip;</span></div>
              <div>Assertions passed: <span className="nx-code-green">10/10</span></div>
              <div><span className="nx-code-green">FINAL BENCHMARK SCORE: 1 (PASS)</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WORKING CONTACT US SECTION (FUNCTIONAL & PERSISTENT)
         ========================================================================= */}
      <section className="nx-section nx-section-surface" id="contact">
        <div className="nx-container">
          <div className="nx-section-header">
            <span className="nx-section-kicker">Get in Touch</span>
            <h2 className="nx-section-title">Contact Us</h2>
            <p className="nx-section-sub">
              Have an evaluation benchmark need or want to discuss an early project? Send us a note below or reach us directly at <EmailLink />.
            </p>
          </div>

          <div className="nx-contact-card">
            <ContactForm id="contact" fields={FIELDS} source="AI lab inquiry" submit="Send Message" note={NOTE} done={DONE} again="Send Another Message" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. FOOTER
         ========================================================================= */}
      </main>

      <footer className="nx-footer">
        <div className="nx-container">
          <div className="nx-footer-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Logo />
            </div>

            <nav className="nx-footer-links" aria-label="Footer Navigation">
              <button
                type="button"
                className="nx-footer-link"
                onClick={openContact}
              >
                Contact Us
              </button>
              <a
                href="https://github.com/Adith-A/nuvonix-accounting-eval-sample"
                target="_blank"
                rel="noopener noreferrer"
                className="nx-footer-link"
              >
                GitHub Sample
              </a>
              <a href="../" className="nx-footer-link">
                AI Systems for Businesses
              </a>
              <a href="../privacy/" className="nx-footer-link">Privacy Policy</a>
              <a href="../terms/" className="nx-footer-link">Terms of Use</a>
              <a href="../accessibility/" className="nx-footer-link">Accessibility</a>
            </nav>
          </div>

          <div className="nx-footer-bottom">
            <span>&copy; 2026 Nuvonix LLC. All rights reserved.</span>
            <span>Direct Email: <EmailLink className="nx-direct-link" /></span>
          </div>
        </div>
      </footer>

      {/* =========================================================================
          MODAL: CONTACT US DIALOG
          A native dialog: the browser keeps focus inside, closes it on Escape
          and returns focus to the button that opened it.
         ========================================================================= */}
      <dialog ref={modal} className="nx-modal-dialog" aria-labelledby="contact-modal-title" onClick={(e) => { if (e.target === modal.current) modal.current.close(); }}>
        <div className="nx-modal-header">
          <h2 id="contact-modal-title" className="nx-modal-title">Contact Nuvonix Labs</h2>
          <button type="button" className="nx-modal-close" onClick={() => modal.current?.close()} aria-label="Close contact form">&times;</button>
        </div>
        <div className="nx-modal-body">
          <ContactForm id="m" fields={FIELDS} source="AI lab inquiry" submit="Send Message" note={NOTE} done={DONE} again="Done" onAgain={() => modal.current?.close()} />
        </div>
      </dialog>
    </div>
  );
}
