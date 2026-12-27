import { useEffect, useRef, useState } from 'react';
import { createGrass } from './grass';
import { prefersReducedMotion, useFrame } from './useMotion';
import WorkflowBoard from './WorkflowBoard';

const BUILT_FOR = ['Dental & implants', 'Plastic surgery & med spas', 'Injury & law firms', 'HVAC & roofing'];

export default function Hero({ paused, onTogglePause }: { paused: boolean; onTogglePause: () => void }) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const grass = useRef<ReturnType<typeof createGrass>>(null);
  const [plain, setPlain] = useState(false);
  // Pointer target and smoothed values, all 0 to 1 across the hero.
  const speed = useRef({ slow: 0, level: 0, n: 0 });
  const fitRef = useRef(() => {});
  const p = useRef({ tx: 0.5, ty: 0.4, x: 0.5, y: 0.4, gx: -9, gy: -9, used: false, wind: 0.5 });

  const draw = (time: number, sway: number) => {
    const s = p.current;
    grass.current?.draw({ time, wind: s.wind, sway, px: s.gx, py: s.gy });
  };

  useEffect(() => {
    const c = canvas.current!;
    grass.current = createGrass(c);
    if (!grass.current) {
      setPlain(true);
      return;
    }
    const fit = () => {
      const r = c.getBoundingClientRect();
      const w = c.offsetWidth || r.width;
      grass.current?.resize(w, c.offsetHeight || r.height, speed.current.level ? 1 : Math.min(window.devicePixelRatio || 1, w > 1700 ? 1 : 1.6));
      draw(1, 0);
    };
    fitRef.current = fit;
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    const lost = (e: Event) => {
      e.preventDefault();
      setPlain(true);
    };
    c.addEventListener('webglcontextlost', lost);
    return () => {
      ro.disconnect();
      c.removeEventListener('webglcontextlost', lost);
      grass.current?.destroy();
      grass.current = null;
    };
  }, []);

  useFrame(hero, paused, (t, dt) => {
    const s = p.current;
    // Slow device: first drop the resolution, then draw every other frame.
    const q = speed.current;
    q.slow = dt > 0.03 ? q.slow + 1 : Math.max(0, q.slow - 1);
    if (q.slow > 45 && q.level < 2) {
      q.level += 1;
      q.slow = 0;
      fitRef.current();
    }
    q.n += 1;
    s.x += (s.tx - s.x) * 0.08;
    s.y += (s.ty - s.y) * 0.08;
    // Two slow sines keep the grass alive when the pointer rests. Touch
    // screens have no pointer, so the gust drifts across by itself.
    const idle = 0.09 * (0.6 * Math.sin(t * 0.7) + 0.4 * Math.sin(t * 1.13 + 1));
    const target = s.used ? s.x + idle : 0.5 + 0.38 * Math.sin(t * 0.32) + idle;
    s.wind += (target - s.wind) * 0.06;
    if (q.level < 2 || q.n % 2) draw(t, 1);
    canvas.current!.style.transform = `translate3d(${(0.5 - s.x) * 2.4}rem, ${(0.5 - s.y) * 0.8}rem, 0)`;
    tilt.current!.style.transform = s.used
      ? `rotateY(${(s.x - 0.5) * 7}deg) rotateX(${(0.5 - s.y) * 5}deg) translateY(${(s.y - 0.5) * 8}px)`
      : 'none';
  });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const r = hero.current!.getBoundingClientRect();
    const g = canvas.current!.getBoundingClientRect();
    const s = p.current;
    s.used = true;
    s.tx = (e.clientX - r.left) / r.width;
    s.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.min(r.height, window.innerHeight)));
    s.gx = (e.clientX - g.left) / g.width;
    s.gy = 1 - (e.clientY - g.top) / g.height;
  };

  return (
    <section className="gx-hero" id="hero" ref={hero} onPointerMove={onMove} onPointerLeave={() => { p.current.gx = -9; p.current.gy = -9; }}>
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

      <canvas ref={canvas} className="gx-grass" hidden={plain} aria-hidden="true" />
      {plain && <div className="gx-grass gx-grass-plain" aria-hidden="true" />}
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
