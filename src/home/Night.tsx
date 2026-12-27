import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './useMotion';
import hillImg from '../assets/grass-hill.webp';

// One example evening, played twice: first with nobody there to answer, then
// with the system on. Scrolling moves the clock; the page never takes over the
// scroll. With reduced motion, or on a screen too short to hold the whole scene,
// it's a plain section with a two-way switch.

const EVENTS = [
  { at: 42, time: '5:42 PM', what: 'A new patient calls about implants', off: 'Voicemail. No message left.', on: 'Answered. Consult booked for Thursday.' },
  { at: 135, time: '7:15 PM', what: 'Someone fills out your web form', off: 'Sits in the inbox until morning.', on: 'Gets a text back and picks a time.' },
  { at: 222, time: '8:42 PM', what: 'A caller asks what a consult costs', off: 'No answer. Calls the next office.', on: 'Gets your approved answer, then a follow-up.' },
  { at: 365, time: '11:05 PM', what: 'A text asks to move an appointment', off: 'Nobody sees it. They don’t show up.', on: 'Moved to a new time on your calendar.' },
];

// Scroll progress to minutes after 5 PM. The clock rewinds halfway through.
const KEYS: [number, number][] = [[0, 0], [0.08, 42], [0.17, 135], [0.26, 222], [0.35, 365], [0.46, 520], [0.54, 20], [0.6, 42], [0.68, 135], [0.76, 222], [0.84, 365], [0.96, 900], [1, 900]];
const minutesAt = (p: number) => {
  for (let i = 1; i < KEYS.length; i++) {
    const [p1, m1] = KEYS[i];
    const [p0, m0] = KEYS[i - 1];
    if (p <= p1) return m0 + ((m1 - m0) * (p - p0)) / (p1 - p0);
  }
  return 900;
};
const clock = (m: number) => {
  const t = (17 * 60 + Math.round(m)) % 1440;
  const h = Math.floor(t / 60);
  return `${h % 12 || 12}:${String(t % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const daylight = (m: number) => (m < 170 ? 1 - m / 170 : m > 760 ? Math.min(1, (m - 760) / 140) : 0);

export default function Night() {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(prefersReducedMotion);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(0);

  // Re-checked only when the width changes: phone toolbars change the height mid-scroll.
  useLayoutEffect(() => {
    let width = 0;
    const fit = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      const [copy, events] = [...inner.current!.children] as HTMLElement[];
      const stacked = events.offsetTop >= copy.offsetTop + copy.offsetHeight;
      const need = stacked ? events.offsetTop + events.offsetHeight - copy.offsetTop : Math.max(copy.offsetHeight, events.offsetHeight);
      setStill(prefersReducedMotion() || need + 96 > window.innerHeight);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    if (still) {
      stage.current!.removeAttribute('style');
      time.current!.textContent = '5 PM to 8 AM';
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current!;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const m = minutesAt(p);
      const second = p >= 0.5;
      time.current!.textContent = clock(m);
      const s = stage.current!.style;
      s.setProperty('--day', daylight(m).toFixed(3));
      s.setProperty('--dawn', m > 760 ? daylight(m).toFixed(3) : '0');
      s.setProperty('--moon', (m / 900).toFixed(4));
      setOn(second);
      setShown(second && p < 0.54 ? 0 : EVENTS.filter((e) => m >= e.at - 1).length);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [still]);

  const go = (next: boolean) => {
    if (still) {
      setOn(next);
      return;
    }
    const el = wrap.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * (next ? 0.9 : 0.4), behavior: 'smooth' });
  };

  return (
    <section className={`gx-night${still ? ' is-still' : ''}`} id="problem" ref={wrap} aria-labelledby="night-title">
      <div className={`gx-night-stage${on ? ' is-on' : ''}`} ref={stage}>
        <div className="gx-sky" aria-hidden="true">
          <i className="gx-stars" /><i className="gx-dusk" /><i className="gx-dawn" /><i className="gx-moon" />
        </div>
        <img className="gx-night-hill" src={hillImg} alt="" loading="lazy" decoding="async" />
        <div className="gx-night-in" ref={inner}>
          <div className="gx-night-copy">
            <h2 id="night-title">
              <span className={on ? '' : 'is-now'} aria-hidden={on}>What happens after you close</span>
              <span className={on ? 'is-now' : ''} aria-hidden={!on}>The same night, answered</span>
            </h2>
            <span className="gx-clock" ref={time} aria-hidden="true" />
            <div className="gx-switch" role="group" aria-label="Show the evening">
              <button type="button" aria-pressed={!on} onClick={() => go(false)}>Nobody there</button>
              <button type="button" aria-pressed={on} onClick={() => go(true)}>Nuvonix on</button>
            </div>
            <span className="gx-night-eg">An example evening, not a real client&rsquo;s.</span>
          </div>
          <ol className="gx-events">
            {EVENTS.map((e, i) => (
              <li key={e.time} className={still || i < shown ? 'is-in' : ''}>
                <span className="gx-ev-time">{e.time}</span>
                <span className="gx-ev-what">{e.what}</span>
                <span className="gx-ev-out">
                  <span className={on ? '' : 'is-now'} aria-hidden={on}>{e.off}</span>
                  <span className={on ? 'is-now' : ''} aria-hidden={!on}>{e.on}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
