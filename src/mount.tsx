import './boot';
import './index.css';
import { Component, useEffect, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { CONTACT_EMAIL } from './lib/contact';

// If a page ever crashes, visitors still get a way to reach us.
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page error:', error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', background: '#fff', color: '#001F3F', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ maxWidth: 520 }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 12 }}>Nuvonix Labs</h1>
          <p style={{ marginBottom: 20 }}>Something went wrong while showing this page. Try reloading it, or email <a href={`mailto:${CONTACT_EMAIL}`} style={{ textDecoration: 'underline' }}>{CONTACT_EMAIL}</a>.</p>
          <button type="button" onClick={() => window.location.reload()} style={{ background: '#001F3F', color: '#fff', padding: '12px 22px', border: 0, fontWeight: 700, cursor: 'pointer' }}>Reload</button>
        </div>
      </div>
    );
  }
}

// A link such as /#contact should land on that section. The browser looks for
// it before the page has its final height, so go there again once it does,
// unless the visitor has started scrolling.
function LandOnSection({ children }: { children: ReactNode }) {
  useEffect(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (!window.location.hash || (nav && nav.type !== 'navigate')) return;
    const go = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    let done = false;
    const stop = () => {
      done = true;
      events.forEach((e) => window.removeEventListener(e, stop));
    };
    const again = () => { if (!done) go(); };
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    go();
    document.fonts?.ready.then(again);
    window.addEventListener('load', again, { once: true });
    const id = window.setTimeout(stop, 4000);
    return () => { clearTimeout(id); stop(); };
  }, []);
  return children;
}

/** Shows a page. The built HTML already holds the page's text, so this swaps
 *  in the working version without a blank moment. */
export function mount(page: ReactNode) {
  const root = document.getElementById('root');
  if (!root) return;
  // Opening animations carry on from where the built page had got to.
  const painted = performance.getEntriesByType('paint')[0]?.startTime;
  if (root.firstElementChild && painted) root.style.setProperty('--since', `${Math.round(painted - performance.now())}ms`);
  createRoot(root).render(<ErrorBoundary><LandOnSection>{page}</LandOnSection></ErrorBoundary>);
}
