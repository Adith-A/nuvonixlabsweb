import { useRef, type ReactNode } from 'react';
import GrassField from '../home/GrassField';
import { PauseButton } from './Shell';

/** The opening scene of the inside pages: the home page's hills, by day or by night. */
export default function PageHero({ badge, title, sub, actions, night, paused, onTogglePause, children }: {
  badge: string;
  title: ReactNode;
  sub: ReactNode;
  actions: ReactNode;
  night?: boolean;
  paused: boolean;
  onTogglePause: () => void;
  children: ReactNode;
}) {
  const hero = useRef<HTMLElement>(null);
  return (
    <section className={`gx-hero sp-hero${night ? ' is-night' : ''}`} id="hero" ref={hero}>
      {night && <><i className="gx-stars sp-stars" aria-hidden="true" /><i className="sp-moon" aria-hidden="true" /></>}
      <div className="sp-hero-in">
        <div className="gx-copy">
          <span className="gx-badge sp-badge">{badge}</span>
          <h1>{title}</h1>
          <p>{sub}</p>
          <div className="gx-actions">{actions}</div>
        </div>
        <div className="sp-demo">{children}</div>
      </div>
      <GrassField host={hero} paused={paused} />
      <div className="gx-hero-foot"><PauseButton paused={paused} onToggle={onTogglePause} /></div>
    </section>
  );
}
