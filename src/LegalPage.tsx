import React from 'react';
import logoMark from './assets/logo-mark.png';
import { SITE_CSS } from './siteStyles';

// Privacy Policy, Terms of Use and Accessibility Statement.
// Each lives one folder below the site root (/privacy/, /terms/,
// /accessibility/), so links back to the site start with "../".

export type LegalKind = 'privacy' | 'terms' | 'accessibility';

const EFFECTIVE = 'December 21, 2026';

const PAGE_CSS = `
.nx-legal {
  max-width: 780px;
  margin: 0 auto;
  padding: 72px 24px 96px;
}
.nx-legal h1 {
  font-size: clamp(2rem, 4vw, 2.6rem);
  font-weight: 800;
  color: var(--nx-navy);
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin-bottom: 8px;
}
.nx-legal .nx-legal-date {
  color: var(--nx-slate);
  font-size: 0.95rem;
  margin-bottom: 36px;
}
.nx-legal h2 {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--nx-navy);
  letter-spacing: -0.01em;
  margin: 36px 0 10px;
}
.nx-legal p,
.nx-legal li {
  font-size: 1rem;
  color: var(--nx-slate);
  line-height: 1.75;
}
.nx-legal p {
  margin-bottom: 14px;
}
.nx-legal ul {
  margin: 0 0 14px 22px;
}
.nx-legal li {
  margin-bottom: 6px;
}
.nx-legal a {
  color: var(--nx-blue);
  text-decoration: underline;
  font-weight: 600;
}
.nx-legal strong {
  color: var(--nx-navy);
}
`;

const Mail = () => <a href="mailto:contact@nuvonixlabs.com">contact@nuvonixlabs.com</a>;

function Privacy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="nx-legal-date">Effective {EFFECTIVE}</p>

      <p>
        This policy explains what information Nuvonix LLC (&ldquo;Nuvonix Labs,&rdquo; &ldquo;we&rdquo; or &ldquo;us&rdquo;) collects through nuvonixlabs.com, how we use it and the choices you have. Questions? Email <Mail />.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>What you send us.</strong> When you use a contact or call-request form, we receive what you enter: your name, email address, business or organization name, phone number if you give one, and your message.</li>
        <li><strong>Basic technical data.</strong> Like any website, our hosting provider (GitHub Pages) receives your IP address and browser details when you load a page, and may keep them briefly in server logs for security and reliability.</li>
      </ul>
      <p>
        This website does not use cookies, analytics, advertising pixels or tracking tools. Our fonts are served from our own site, so loading a page doesn&rsquo;t send your information to a font provider.
      </p>

      <h2>Businesses we contact</h2>
      <p>
        We sometimes call or email businesses to introduce our services. For that, we keep business contact details from public sources, such as a company&rsquo;s own website or Google listing, along with notes from our conversations. If you&rsquo;d rather not hear from us, tell us on the call or email <Mail /> and we&rsquo;ll stop.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your inquiry and set up a call.</li>
        <li>To provide and improve our services if you become a client.</li>
        <li>To keep basic business records and protect the site from abuse.</li>
      </ul>
      <p>
        We don&rsquo;t sell your personal information, or share it for targeted advertising. If you use a form, we only contact you about your inquiry, by email or by phone if you gave us your number. We don&rsquo;t send marketing text messages.
      </p>

      <h2>Who we share it with</h2>
      <p>We share information only with service providers that help us run the site and reply to you:</p>
      <ul>
        <li><strong>Web3Forms</strong>, which delivers form submissions to our inbox.</li>
        <li><strong>Our email provider</strong>, which stores the emails we send and receive.</li>
        <li><strong>GitHub</strong>, which hosts this website.</li>
      </ul>
      <p>
        We may also disclose information if the law requires it, to protect our rights or safety or those of others, or as part of a sale or reorganization of our business.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiry emails for as long as needed to respond and to keep reasonable business records, and then delete them. You can ask us to delete yours at any time.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask us to tell you what information we have about you, correct it or delete it, by emailing <Mail />. Depending on where you live, you may have additional rights under state privacy laws. We honor these requests for everyone, and we won&rsquo;t treat you differently for making one.
      </p>

      <h2>Client data</h2>
      <p>
        This policy covers this website. Information we handle while providing services to clients, such as the calls and messages an AI system answers for a business, is governed by our written agreement with that client. For healthcare clients, that includes a HIPAA Business Associate Agreement, signed before we handle patient information.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable measures to protect information, including encrypted connections (HTTPS) and limiting who can access submissions. No method of sending or storing information is completely secure, so we can&rsquo;t guarantee absolute security.
      </p>

      <h2>Children</h2>
      <p>
        This website is for businesses and isn&rsquo;t directed to children under 16. We don&rsquo;t knowingly collect information from them.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we&rsquo;ll post the new version here and update the effective date above.
      </p>
    </>
  );
}

function Terms() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p className="nx-legal-date">Effective {EFFECTIVE}</p>

      <p>
        These terms apply to your use of nuvonixlabs.com, operated by Nuvonix LLC (&ldquo;Nuvonix Labs,&rdquo; &ldquo;we&rdquo; or &ldquo;us&rdquo;). By using the site, you agree to them. If you don&rsquo;t agree, please don&rsquo;t use the site.
      </p>

      <h2>Information on this site</h2>
      <p>
        The content on this site is general information about our services. It isn&rsquo;t legal, medical, tax, financial or compliance advice, and it doesn&rsquo;t create a professional relationship. Talk to a qualified professional about your own situation.
      </p>

      <h2>Prices and services</h2>
      <p>
        Any prices shown on this site are starting prices in US dollars and are not an offer. Your actual price, scope, timeline and terms are set in a written quote and a signed agreement. If anything on this site differs from that agreement, the agreement controls. We may change our services and prices at any time.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Send spam, unlawful content or someone else&rsquo;s personal information through our forms.</li>
        <li>Try to break into, overload, scan for weaknesses in, or disrupt the site or the services behind it.</li>
        <li>Copy or scrape the site in bulk, or use it to build a competing product.</li>
        <li>Pretend to be someone else or misrepresent who you work for.</li>
      </ul>

      <h2>Our content</h2>
      <p>
        The site&rsquo;s text, design, logos and other materials belong to Nuvonix LLC or its licensors. You may view and share pages for your own business use, but you may not copy, change or reuse them otherwise without our written permission. Code we publish under an open-source license, such as our public GitHub sample, is governed by that license.
      </p>

      <h2>Other websites</h2>
      <p>
        Links to other sites, such as GitHub, are provided for convenience. We don&rsquo;t control those sites and aren&rsquo;t responsible for their content or practices.
      </p>

      <h2>Disclaimers</h2>
      <p>
        The site is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; To the fullest extent the law allows, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. We don&rsquo;t promise that the site will always be available, error-free or free of harmful components.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, Nuvonix LLC will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits or data, arising from your use of the site. Our total liability for any claim relating to the site is limited to $100. These limits don&rsquo;t apply where the law doesn&rsquo;t allow them.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Indiana, without regard to its conflict-of-law rules. Any dispute about the site will be handled in the state or federal courts located in Indiana, unless the law requires otherwise.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms by posting a new version here with a new effective date. Using the site after a change means you accept the updated terms.
      </p>

      <h2>Contact</h2>
      <p>Questions about these terms: <Mail />.</p>
    </>
  );
}

function Accessibility() {
  return (
    <>
      <h1>Accessibility Statement</h1>
      <p className="nx-legal-date">Last reviewed {EFFECTIVE}</p>

      <p>
        Nuvonix Labs wants everyone, including people with disabilities, to be able to use this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.
      </p>

      <h2>What we&rsquo;ve done</h2>
      <ul>
        <li>Text and buttons are designed to meet WCAG AA color-contrast levels.</li>
        <li>Every page can be used with a keyboard alone, shows a visible focus outline, and has a &ldquo;Skip to main content&rdquo; link.</li>
        <li>Pages use proper headings and page regions so screen readers can navigate them.</li>
        <li>Every form field has a visible label, and fields support browser autofill.</li>
        <li>Animations are turned off when your device is set to reduce motion.</li>
        <li>Pages work when zoomed to 200% and on small phone screens.</li>
        <li>We test the pages with automated accessibility checks after changes.</li>
      </ul>

      <h2>Known limitations</h2>
      <p>
        Automated checks can&rsquo;t catch everything. If something on this site is hard to use with your device or assistive technology, we want to know.
      </p>

      <h2>Contact us</h2>
      <p>
        If you have trouble using any part of this site, or need information in a different format, email <Mail /> and tell us the page and the problem. We aim to reply within two business days and will work with you to get you the information you need.
      </p>
    </>
  );
}

const TITLES: Record<LegalKind, string> = {
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
  accessibility: 'Accessibility Statement',
};

export default function LegalPage({ kind }: { kind: LegalKind }) {
  return (
    <div className="nx-app">
      <style>{SITE_CSS + PAGE_CSS}</style>
      <a href="#main" className="nx-skip-link">Skip to main content</a>

      <header className="nx-header">
        <div className="nx-container">
          <div className="nx-header-inner">
            <a href="../" className="nx-brand" aria-label="Nuvonix Labs home">
              <img src={logoMark} alt="" className="nx-logo-img" />
              <span>Nuvonix Labs</span>
            </a>
            <div className="nx-nav-group">
              <a href="../#contact" className="nx-btn-primary">Book a Call</a>
            </div>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <article className="nx-legal" aria-label={TITLES[kind]}>
          {kind === 'privacy' && <Privacy />}
          {kind === 'terms' && <Terms />}
          {kind === 'accessibility' && <Accessibility />}
        </article>
      </main>

      <footer className="nx-footer">
        <div className="nx-container">
          <div className="nx-footer-inner">
            <a href="../" style={{ display: 'flex', alignItems: 'center', gap: '10px' }} aria-label="Nuvonix Labs home">
              <img src={logoMark} alt="" className="nx-footer-logo-img" />
              <strong style={{ color: 'var(--nx-navy)', fontSize: '1.05rem', letterSpacing: '-0.02em' }}>Nuvonix Labs</strong>
            </a>
            <nav className="nx-footer-links" aria-label="Footer navigation">
              <a href="../" className="nx-footer-link">Home</a>
              <a href="../privacy/" className="nx-footer-link">Privacy Policy</a>
              <a href="../terms/" className="nx-footer-link">Terms of Use</a>
              <a href="../accessibility/" className="nx-footer-link">Accessibility</a>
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
