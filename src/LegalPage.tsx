import { EmailLink } from './lib/ContactForm';
import { Shell } from './site/Shell';
import hillImg from './assets/grass-hill.webp';
import './site/pages.css';

// Privacy Policy, Terms of Use and Accessibility Statement.
// Each lives one folder below the site root (/privacy/, /terms/,
// /accessibility/), so links back to the site start with "../".

export type LegalKind = 'privacy' | 'terms' | 'accessibility';

const EFFECTIVE = 'December 21, 2026';

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-');
const H = ({ children }: { children: string }) => <h2 id={slug(children)}>{children}</h2>;
const Mail = () => <EmailLink className="" />;

function Privacy() {
  return (
    <>
      <p>
        This policy explains what information Nuvonix LLC (&ldquo;Nuvonix Labs,&rdquo; &ldquo;we&rdquo; or &ldquo;us&rdquo;) collects through nuvonixlabs.com, how we use it and the choices you have. Questions? Email <Mail />.
      </p>

      <H>What we collect</H>
      <ul>
        <li><strong>What you send us.</strong> When you use a contact or call-request form, we receive what you enter: your name, email address, business or organization name, phone number if you give one, and your message.</li>
        <li><strong>Basic technical data.</strong> Like any website, our hosting provider (GitHub Pages) receives your IP address and browser details when you load a page, and may keep them briefly in server logs for security and reliability.</li>
      </ul>
      <p>
        This website does not use cookies, analytics, advertising pixels or tracking tools. Our fonts are served from our own site, so loading a page doesn&rsquo;t send your information to a font provider.
      </p>

      <H>Businesses we contact</H>
      <p>
        We sometimes call or email businesses to introduce our services. For that, we keep business contact details from public sources, such as a company&rsquo;s own website or Google listing, along with notes from our conversations. If you&rsquo;d rather not hear from us, tell us on the call or email <Mail /> and we&rsquo;ll stop.
      </p>

      <H>How we use it</H>
      <ul>
        <li>To reply to your inquiry and set up a call.</li>
        <li>To provide and improve our services if you become a client.</li>
        <li>To keep basic business records and protect the site from abuse.</li>
      </ul>
      <p>
        We don&rsquo;t sell your personal information, or share it for targeted advertising. If you use a form, we only contact you about your inquiry, by email or by phone if you gave us your number. We don&rsquo;t send marketing text messages.
      </p>

      <H>Who we share it with</H>
      <p>We share information only with service providers that help us run the site and reply to you:</p>
      <ul>
        <li><strong>Web3Forms</strong>, which delivers form submissions to our inbox.</li>
        <li><strong>Our email provider</strong>, which stores the emails we send and receive.</li>
        <li><strong>GitHub</strong>, which hosts this website.</li>
      </ul>
      <p>
        We may also disclose information if the law requires it, to protect our rights or safety or those of others, or as part of a sale or reorganization of our business.
      </p>

      <H>How long we keep it</H>
      <p>
        We keep inquiry emails for as long as needed to respond and to keep reasonable business records, and then delete them. You can ask us to delete yours at any time.
      </p>

      <H>Your choices and rights</H>
      <p>
        You can ask us to tell you what information we have about you, correct it or delete it, by emailing <Mail />. Depending on where you live, you may have additional rights under state privacy laws. We honor these requests for everyone, and we won&rsquo;t treat you differently for making one.
      </p>

      <H>Client data</H>
      <p>
        This policy covers this website. Information we handle while providing services to clients, such as the calls and messages an AI system answers for a business, is governed by our written agreement with that client. For healthcare clients, that includes a HIPAA Business Associate Agreement, signed before we handle patient information.
      </p>

      <H>Security</H>
      <p>
        We use reasonable measures to protect information, including encrypted connections (HTTPS) and limiting who can access submissions. No method of sending or storing information is completely secure, so we can&rsquo;t guarantee absolute security.
      </p>

      <H>Children</H>
      <p>
        This website is for businesses and isn&rsquo;t directed to children under 16. We don&rsquo;t knowingly collect information from them.
      </p>

      <H>Changes</H>
      <p>
        If we change this policy, we&rsquo;ll post the new version here and update the effective date above.
      </p>
    </>
  );
}

function Terms() {
  return (
    <>
      <p>
        These terms apply to your use of nuvonixlabs.com, operated by Nuvonix LLC (&ldquo;Nuvonix Labs,&rdquo; &ldquo;we&rdquo; or &ldquo;us&rdquo;). By using the site, you agree to them. If you don&rsquo;t agree, please don&rsquo;t use the site.
      </p>

      <H>Information on this site</H>
      <p>
        The content on this site is general information about our services. It isn&rsquo;t legal, medical, tax, financial or compliance advice, and it doesn&rsquo;t create a professional relationship. Talk to a qualified professional about your own situation.
      </p>

      <H>Prices and services</H>
      <p>
        Any prices shown on this site are starting prices in US dollars and are not an offer. Your actual price, scope, timeline and terms are set in a written quote and a signed agreement. If anything on this site differs from that agreement, the agreement controls. We may change our services and prices at any time.
      </p>

      <H>Acceptable use</H>
      <p>You agree not to:</p>
      <ul>
        <li>Send spam, unlawful content or someone else&rsquo;s personal information through our forms.</li>
        <li>Try to break into, overload, scan for weaknesses in, or disrupt the site or the services behind it.</li>
        <li>Copy or scrape the site in bulk, or use it to build a competing product.</li>
        <li>Pretend to be someone else or misrepresent who you work for.</li>
      </ul>

      <H>Our content</H>
      <p>
        The site&rsquo;s text, design, logos and other materials belong to Nuvonix LLC or its licensors. You may view and share pages for your own business use, but you may not copy, change or reuse them otherwise without our written permission. Code we publish under an open-source license, such as our public GitHub sample, is governed by that license.
      </p>

      <H>Other websites</H>
      <p>
        Links to other sites, such as GitHub, are provided for convenience. We don&rsquo;t control those sites and aren&rsquo;t responsible for their content or practices.
      </p>

      <H>Disclaimers</H>
      <p>
        The site is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; To the fullest extent the law allows, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. We don&rsquo;t promise that the site will always be available, error-free or free of harmful components.
      </p>

      <H>Limitation of liability</H>
      <p>
        To the fullest extent the law allows, Nuvonix LLC will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits or data, arising from your use of the site. Our total liability for any claim relating to the site is limited to $100. These limits don&rsquo;t apply where the law doesn&rsquo;t allow them.
      </p>

      <H>Governing law</H>
      <p>
        These terms are governed by the laws of the State of Indiana, without regard to its conflict-of-law rules. Any dispute about the site will be handled in the state or federal courts located in Indiana, unless the law requires otherwise.
      </p>

      <H>Changes</H>
      <p>
        We may update these terms by posting a new version here with a new effective date. Using the site after a change means you accept the updated terms.
      </p>

      <H>Contact</H>
      <p>Questions about these terms: <Mail />.</p>
    </>
  );
}

function Accessibility() {
  return (
    <>
      <p>
        Nuvonix Labs wants everyone, including people with disabilities, to be able to use this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.
      </p>

      <H>What we&rsquo;ve done</H>
      <ul>
        <li>Text and buttons are designed to meet WCAG AA color-contrast levels.</li>
        <li>Every page can be used with a keyboard alone, shows a visible focus outline, and has a &ldquo;Skip to main content&rdquo; link.</li>
        <li>Pages use proper headings and page regions so screen readers can navigate them.</li>
        <li>Every form field has a visible label, and fields support browser autofill.</li>
        <li>Animations are turned off when your device is set to reduce motion.</li>
        <li>Pages work when zoomed to 200% and on small phone screens.</li>
        <li>We test the pages with automated accessibility checks after changes.</li>
      </ul>

      <H>Known limitations</H>
      <p>
        Automated checks can&rsquo;t catch everything. If something on this site is hard to use with your device or assistive technology, we want to know.
      </p>

      <H>Contact us</H>
      <p>
        If you have trouble using any part of this site, or need information in a different format, email <Mail /> and tell us the page and the problem. We aim to reply within two business days and will work with you to get you the information you need.
      </p>
    </>
  );
}

const PAGES = {
  privacy: { title: 'Privacy Policy', date: `Effective ${EFFECTIVE}`, Body: Privacy, sections: ['What we collect', 'Businesses we contact', 'How we use it', 'Who we share it with', 'How long we keep it', 'Your choices and rights', 'Client data', 'Security', 'Children', 'Changes'] },
  terms: { title: 'Terms of Use', date: `Effective ${EFFECTIVE}`, Body: Terms, sections: ['Information on this site', 'Prices and services', 'Acceptable use', 'Our content', 'Other websites', 'Disclaimers', 'Limitation of liability', 'Governing law', 'Changes', 'Contact'] },
  accessibility: { title: 'Accessibility Statement', date: `Last reviewed ${EFFECTIVE}`, Body: Accessibility, sections: ['What we\u2019ve done', 'Known limitations', 'Contact us'] },
};

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { title, date, Body, sections } = PAGES[kind];
  // Nothing moves on these pages, so there's no motion to pause.
  return (
    <Shell cta={{ href: '../#contact', label: 'Book a Call' }} paused>
      <div className="lg-head" id="hero">
        <h1>{title}</h1>
        <p>{date}</p>
        <img src={hillImg} alt="" />
      </div>
      <div className="gx-wrap lg">
        <nav aria-label="On this page">
          <ul>{sections.map((s) => <li key={s}><a href={`#${slug(s)}`}>{s}</a></li>)}</ul>
        </nav>
        <article><Body /></article>
      </div>
    </Shell>
  );
}
