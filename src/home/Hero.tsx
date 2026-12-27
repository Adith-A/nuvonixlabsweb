import { useRef } from 'react';
import GrassField from './GrassField';
import { prefersReducedMotion } from './useMotion';
import WorkflowBoard from './WorkflowBoard';

const BUILT_FOR = ['Dental & implants', 'Plastic surgery & med spas', 'Injury & law firms', 'HVAC & roofing'];

export default function Hero({ paused, onTogglePause }: { paused: boolean; onTogglePause: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  return (
    <section className="gx-hero" id="hero" ref={hero}>
      <div className="gx-copy">
        <span className="gx-badge">
          <span className="gx-badge-disc" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" /></svg>
          </span>
          Done-for-you AI systems
        </span>
        <h1>
          AI systems built to turn <br />
          inquiries into appointments
        </h1>
        <p>We build and run the system that answers, books, follows up and brings people back, for practices, law firms and home-service companies.</p>
        <div className="gx-actions">
          <a href="#contact" className="gx-btn gx-btn-dark">Book a 15-Minute Call</a>
          <a href="#system" className="gx-btn-text">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l11 7-11 7z" /></svg>
            See what it does
          </a>
        </div>
      </div>

      <div className="gx-scene">
        <div className="gx-tilt" ref={tilt}>
          <WorkflowBoard paused={paused} />
        </div>
      </div>

      <GrassField
        host={hero}
        paused={paused}
        onFrame={(p) => {
          tilt.current!.style.transform = p.used
            ? `rotateY(${(p.x - 0.5) * 7}deg) rotateX(${(0.5 - p.y) * 5}deg) translateY(${(p.y - 0.5) * 8}px)`
            : 'none';
        }}
      />
      <div className="gx-hero-foot">
        <ul className="gx-built" aria-label="Built for">
          {BUILT_FOR.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <button type="button" className="gx-pause" aria-pressed={paused} onClick={onTogglePause}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} fill="currentColor" />
          </svg>
          {paused ? 'Play motion' : 'Pause motion'}
        </button>
      </div>
    </section>
  );
}

export { prefersReducedMotion };
