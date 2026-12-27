import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { onServer, prefersReducedMotion } from './useMotion';
import hillImg from '../assets/grass-hill.webp';

// One example evening, seen twice: with nobody there to answer, and with the
// system on. On a computer, scrolling moves the clock (the page never takes
// over the scroll). On phones, tablets, short screens and with reduced motion,
// it's a time slider instead.

const EVENTS = [
  { at: 42, time: '5:42 PM', what: 'A new patient calls about implants', off: 'Voicemail. No message left.', on: 'Answered. Booked for Thursday.' },
  { at: 135, time: '7:15 PM', what: 'Someone fills out your web form', off: 'Sits in the inbox until morning.', on: 'Gets a text back and picks a time.' },
  { at: 222, time: '8:42 PM', what: 'A caller asks what a consult costs', off: 'No answer. Calls the next office.', on: 'Gets your answer and a follow-up.' },
  { at: 365, time: '11:05 PM', what: 'A text asks to reschedule', off: 'Nobody sees it. They don’t show up.', on: 'Moved to an open time.' },
];

type Keys = [number, number][];
const along = (keys: Keys, p: number) => {
  for (let i = 1; i < keys.length; i++) {
    const [p1, m1] = keys[i];
    const [p0, m0] = keys[i - 1];
    if (p <= p1) return m0 + ((m1 - m0) * (p - p0)) / (p1 - p0);
  }
  return keys[keys.length - 1][1];
};
// Scroll progress to minutes after 5 PM. The clock rewinds halfway through.
const SCROLL: Keys = [[0, 0], [0.08, 42], [0.17, 135], [0.26, 222], [0.35, 365], [0.46, 520], [0.54, 20], [0.6, 42], [0.68, 135], [0.76, 222], [0.84, 365], [0.96, 900], [1, 900]];
// Slider position to minutes, with the four events evenly spread along it.
const SLIDE: Keys = [[0, 0], [14, 42], [34, 135], [54, 222], [74, 365], [100, 900]];
const TICKS = [14, 34, 54, 74];
const PLAY_MS = 4600;

const clock = (m: number) => {
  const t = (17 * 60 + Math.round(m)) % 1440;
  const h = Math.floor(t / 60);
  return `${h % 12 || 12}:${String(t % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const daylight = (m: number) => (m < 170 ? 1 - m / 170 : m > 760 ? Math.min(1, (m - 760) / 140) : 0);
const dawn = (m: number) => (m > 760 ? daylight(m) : 0);
const count = (m: number) => EVENTS.filter((e) => m >= e.at - 1).length;
// The built page is the slider with the whole night showing.
const wantsSlider = () => onServer || prefersReducedMotion() || window.matchMedia('(max-width: 1100px)').matches;

export default function Night({ paused }: { paused: boolean }) {
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [slide, setSlide] = useState(wantsSlider);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(0);
  const [pos, setPos] = useState(() => (onServer || prefersReducedMotion() ? 100 : 0));
  const m = along(SLIDE, pos);

  // Re-checked only when the width changes: phone toolbars change the height mid-scroll.
  useLayoutEffect(() => {
    let width = 0;
    const fit = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      setSlide(wantsSlider() || Math.max(copy.current!.offsetHeight, list.current!.offsetHeight) + 96 > window.innerHeight);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // Computer: scrolling moves the clock.
  useEffect(() => {
    if (slide) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = wrap.current!;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const now = along(SCROLL, p);
      const second = p >= 0.5;
      time.current!.textContent = clock(now);
      const s = stage.current!.style;
      s.setProperty('--day', daylight(now).toFixed(3));
      s.setProperty('--dawn', dawn(now).toFixed(3));
      s.setProperty('--moon', (now / 900).toFixed(4));
      setOn(second);
      setShown(second && p < 0.54 ? 0 : count(now));
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [slide]);

  // Slider: plays the evening through once, then it's theirs to drag.
  const stop = () => cancelAnimationFrame(raf.current);
  const play = () => {
    stop();
    if (paused || prefersReducedMotion()) {
      setPos(100);
      return;
    }
    let from = 0;
    const step = (t: number) => {
      from ||= t;
      const p = Math.min(100, ((t - from) / PLAY_MS) * 100);
      setPos(p);
      if (p < 100) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  const playRef = useRef(play);
  useEffect(() => { playRef.current = play; });
  useEffect(() => {
    if (!slide) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      playRef.current();
    }, { threshold: 1, rootMargin: '0px 0px -18% 0px' });
    io.observe(dial.current!);
    return () => { io.disconnect(); cancelAnimationFrame(raf.current); };
  }, [slide]);

  const go = (next: boolean) => {
    if (slide) {
      setOn(next);
      play();
      return;
    }
    const el = wrap.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * (next ? 0.9 : 0.4), behavior: 'smooth' });
  };

  const reached = slide ? count(m) : shown;
  const sky = slide ? ({ '--day': daylight(m).toFixed(3), '--dawn': dawn(m).toFixed(3), '--p': (pos / 100).toFixed(4) } as CSSProperties) : undefined;

  return (
    <section className={`gx-night${slide ? ' is-slide' : ''}`} id="problem" ref={wrap} aria-labelledby="night-title">
      <div className={`gx-night-stage${on ? ' is-on' : ''}`} ref={stage} style={sky}>
        <div className="gx-sky" aria-hidden="true">
          <i className="gx-stars" /><i className="gx-dusk" /><i className="gx-dawn" />{!slide && <i className="gx-moon" />}
        </div>
        <img className="gx-night-hill" src={hillImg} alt="" loading="lazy" decoding="async" />
        <div className="gx-night-in">
          <div className="gx-night-copy" ref={copy}>
            <h2 id="night-title">
              <span className={on ? '' : 'is-now'} aria-hidden={on}>What happens after you close</span>
              <span className={on ? 'is-now' : ''} aria-hidden={!on}>The same night, answered</span>
            </h2>
            {!slide && <span className="gx-clock" ref={time} aria-hidden="true" />}
            <div className="gx-switch" role="group" aria-label="Show the evening">
              <button type="button" aria-pressed={!on} onClick={() => go(false)}>Nobody there</button>
              <button type="button" aria-pressed={on} onClick={() => go(true)}>Nuvonix on</button>
            </div>
            <span className="gx-night-eg">An example evening, not a real client&rsquo;s.</span>
          </div>
          {slide && (
            <div className="gx-dial" ref={dial}>
              <div className="gx-dial-top" aria-hidden="true">
                <span className="gx-clock">{clock(m)}</span>
                <span className="gx-tally">{reached} {on ? 'handled' : 'missed'}</span>
              </div>
              <div className="gx-track">
                <i className="gx-track-fill" />
                {TICKS.map((t, i) => <i key={t} className={`gx-tick${i < reached ? ' is-in' : ''}`} style={{ '--t': t / 100 } as CSSProperties} />)}
                <input
                  type="range" min={0} max={100} step={1} value={Math.round(pos)}
                  aria-label="Time of night" aria-valuetext={`${clock(m)}, ${reached} of ${EVENTS.length} ${on ? 'handled' : 'missed'}`}
                  onPointerDown={stop}
                  onChange={(e) => { stop(); setPos(Number(e.target.value)); }}
                />
              </div>
              <div className="gx-dial-ends" aria-hidden="true"><span>5 PM</span><span>Drag through the night</span><span>8 AM</span></div>
            </div>
          )}
          <ol className="gx-events" ref={list}>
            {EVENTS.map((e, i) => (
              <li key={e.time} className={i < reached ? 'is-in' : ''}>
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
