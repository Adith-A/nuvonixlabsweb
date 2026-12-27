import { useRef } from 'react';
import GrassField from './GrassField';
import { FOOT_HILLS } from './grass';
import { LogoMark } from '../Logo';
import { EmailLink } from '../lib/ContactForm';

// The page ends where it began: the same hills, with the name standing behind them.
export default function SiteFooter({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <footer className="gx-foot" ref={ref}>
      <div className="gx-giant" aria-hidden="true"><LogoMark /><span>NUVONIX</span></div>
      <GrassField host={ref} paused={paused} hills={FOOT_HILLS} />
      <div className="gx-foot-in">
        <nav aria-label="Footer navigation">
          <a href="#system">What It Does</a>
          <a href="#plans">Plans</a>
          <a href="#contact">Book a Call</a>
          <a href="services/">AI Policy for Accounting Firms</a>
          <a href="#ai-labs">RL Environments &amp; Evals for AI Labs</a>
          <a href="privacy/">Privacy Policy</a>
          <a href="terms/">Terms of Use</a>
          <a href="accessibility/">Accessibility</a>
        </nav>
        <div className="gx-foot-end">
          <span>&copy; 2026 Nuvonix LLC. All rights reserved.</span>
          <EmailLink className="" />
        </div>
      </div>
    </footer>
  );
}
