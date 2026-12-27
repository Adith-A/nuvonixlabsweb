import { useEffect, useRef, useState, type ReactNode } from 'react';
import Logo, { LogoMark } from '../Logo';
import { EmailLink } from '../lib/ContactForm';
import { SITE_CSS } from '../siteStyles';
import GrassField from '../home/GrassField';
import { FOOT_HILLS } from '../home/grass';
import '../home/home.css';

// The frame every page shares: header, footer and motion button.
// `root` is the path back to the home page: '' on the home page, '../' on the
// pages one folder down. Links stay relative so the site works on the custom
// domain and under a GitHub Pages sub-path.

export type NavLink = { href: string; label: string };

export function PauseButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="gx-pause" aria-pressed={paused} onClick={onToggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} fill="currentColor" />
      </svg>
      {paused ? 'Play motion' : 'Pause motion'}
    </button>
  );
}

// The page ends where it began: the same hills, with the name standing behind them.
function SiteFooter({ paused, root }: { paused: boolean; root: string }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <footer className="gx-foot" ref={ref}>
      <div className="gx-giant" aria-hidden="true"><LogoMark /><span>NUVONIX</span></div>
      <GrassField host={ref} paused={paused} hills={FOOT_HILLS} />
      <div className="gx-foot-in">
        <nav aria-label="Footer navigation">
          <a href={root || './'}>Home</a>
          <a href={`${root}#system`}>What It Does</a>
          <a href={`${root}#plans`}>Plans</a>
          <a href={`${root}#contact`}>Book a Call</a>
          <a href={`${root}services/`}>AI Policy &amp; Setup for Small Firms</a>
          <a href={`${root}eval/`}>RL Environments &amp; Evals for AI Labs</a>
          <a href={`${root}privacy/`}>Privacy Policy</a>
          <a href={`${root}terms/`}>Terms of Use</a>
          <a href={`${root}accessibility/`}>Accessibility</a>
        </nav>
        <div className="gx-foot-end">
          <span>&copy; 2026 Nuvonix LLC. All rights reserved.</span>
          <EmailLink className="" />
        </div>
      </div>
    </footer>
  );
}

export function Shell({ root = '../', nav = [], cta, paused, children }: {
  root?: string;
  nav?: NavLink[];
  cta: NavLink;
  paused: boolean;
  children: ReactNode;
}) {
  const [solid, setSolid] = useState(false);

  // The header is clear over the hero and turns white once it has scrolled by.
  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting), { rootMargin: '-68px 0px 0px 0px' });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div className="nx-app gx">
      <style>{SITE_CSS}</style>
      <a href="#main" className="nx-skip-link">Skip to main content</a>
      <header className={`gx-nav${solid ? ' is-solid' : ''}`}>
        <div className="gx-nav-in">
          <a href={root || './'} className="gx-logo" aria-label="Nuvonix Labs home"><Logo /></a>
          {nav.length > 0 && (
            <nav className="gx-links-nav" aria-label="Primary navigation">
              {nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            </nav>
          )}
          <a href={cta.href} className="gx-btn gx-btn-light gx-nav-btn">{cta.label}</a>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter paused={paused} root={root} />
    </div>
  );
}

export function ContactSection({ title, children, form }: { title: ReactNode; children: ReactNode; form: ReactNode }) {
  return (
    <section className="gx-contact" id="contact">
      <div className="gx-wrap">
        <div className="gx-contact-copy">
          <h2>{title}</h2>
          {children}
          <p>Prefer email? <EmailLink className="" /></p>
        </div>
        <div className="nx-contact-card">{form}</div>
      </div>
    </section>
  );
}

export const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
