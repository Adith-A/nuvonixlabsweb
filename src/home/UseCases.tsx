import { useEffect, useRef, useState } from 'react';
import { onServer, useFrame } from './useMotion';
import hillImg from '../assets/grass-hill.webp';
import closeImg from '../assets/grass-close.webp';

const PHONE = 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 2.8-1.7 3.4a16 16 0 0 0 6 6l3.4-1.7 2.8.7a2 2 0 0 1 1.7 2z';
const CAL = 'M3 6h18v15H3zM3 10h18M8 3v5M16 3v5M9 15l2 2 4-4';

function Card({ className, img, children }: { className: string; img: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(onServer);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <article
      ref={ref}
      className={`gx-card ${className}${seen ? ' is-in' : ''}`}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty('--gx', String(0.5 - (e.clientX - r.left) / r.width));
      }}
      onPointerLeave={() => ref.current!.style.setProperty('--gx', '0')}
    >
      <svg className="gx-arcs" viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="120" cy="420" r="260" /><circle cx="120" cy="420" r="340" />
        <rect x="560" y="-60" width="320" height="220" rx="110" /><circle cx="760" cy="330" r="150" />
      </svg>
      <img className="gx-card-grass" src={img} alt="" loading="lazy" decoding="async" />
      {children}
    </article>
  );
}

// Two linked discs: a call and a calendar. Sprung to their home spots, drawn
// to the pointer, and draggable. Purely decorative.
function LinkedDiscs({ paused }: { paused: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const els = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const rod = useRef<HTMLDivElement>(null);
  const st = useRef({ p: [{ x: 0, y: 0 }, { x: 0, y: 0 }], v: [{ x: 0, y: 0 }, { x: 0, y: 0 }], ptr: null as null | { x: number; y: number }, held: -1, ready: false });
  const L = 12.3;

  const unit = () => parseFloat(getComputedStyle(box.current!).fontSize);
  const homes = () => {
    const w = box.current!.clientWidth / unit();
    const m = box.current!.clientHeight / unit() / 2;
    return [{ x: w / 2 - 4.6, y: m - 3 }, { x: w / 2 + 5, y: m + 4.6 }];
  };
  const paint = () => {
    const { p } = st.current;
    els.forEach((e, i) => { e.current!.style.transform = `translate(${p[i].x}em, ${p[i].y}em) translate(-50%, -50%)`; });
    const a = Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x);
    rod.current!.style.transform = `translate(${p[0].x}em, ${p[0].y}em) rotate(${a}rad)`;
  };
  const place = () => {
    st.current.p = homes();
    st.current.v = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
    paint();
  };
  useEffect(() => {
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);

  useFrame(box, paused, (_t, dt) => {
    const s = st.current;
    const h = homes();
    const prev = s.p.map((q) => ({ ...q }));
    s.p.forEach((q, i) => {
      if (s.held === i && s.ptr) {
        q.x += (s.ptr.x - q.x) * 0.4;
        q.y += (s.ptr.y - q.y) * 0.4;
        return;
      }
      let ax = (h[i].x - q.x) * 34;
      let ay = (h[i].y - q.y) * 34;
      if (s.ptr && s.held < 0) {
        const dx = s.ptr.x - q.x;
        const dy = s.ptr.y - q.y;
        const d = Math.hypot(dx, dy);
        if (d < 20) { ax += dx * 9 * (1 - d / 20); ay += dy * 9 * (1 - d / 20); }
      }
      const damp = Math.exp(-3.2 * dt);
      s.v[i].x = (s.v[i].x + ax * dt) * damp;
      s.v[i].y = (s.v[i].y + ay * dt) * damp;
      q.x += s.v[i].x * dt;
      q.y += s.v[i].y * dt;
    });
    const dx = s.p[1].x - s.p[0].x;
    const dy = s.p[1].y - s.p[0].y;
    const d = Math.hypot(dx, dy) || 1;
    const c = (d - L) / d;
    const wa = s.held === 0 ? 0 : s.held === 1 ? 1 : 0.4;
    s.p[0].x += dx * c * wa; s.p[0].y += dy * c * wa;
    s.p[1].x -= dx * c * (1 - wa); s.p[1].y -= dy * c * (1 - wa);
    s.p.forEach((q, i) => {
      s.v[i].x = s.v[i].x * 0.4 + ((q.x - prev[i].x) / dt) * 0.6;
      s.v[i].y = s.v[i].y * 0.4 + ((q.y - prev[i].y) / dt) * 0.6;
    });
    paint();
  });

  const at = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / unit(), y: (e.clientY - r.top) / unit() };
  };

  return (
    <div className="gx-discs" ref={box} aria-hidden="true"
      onPointerMove={(e) => { st.current.ptr = at(e); }}
      onPointerLeave={() => { if (st.current.held < 0) st.current.ptr = null; }}
    >
      <div className="gx-rod" ref={rod} />
      {[PHONE, CAL].map((d, i) => (
        <div key={i} ref={els[i]} className={`gx-disc gx-disc-${i}`}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); st.current.held = i; st.current.ptr = at(e); }}
          onPointerUp={() => { st.current.held = -1; }}
          onPointerCancel={() => { st.current.held = -1; }}
        >
          <svg viewBox="0 0 24 24"><path d={d} /></svg>
        </div>
      ))}
    </div>
  );
}

const FLOW = [
  { head: 'New inquiry', body: 'Asks about a consult, doesn’t book', label: 'still deciding' },
  { head: 'Next day', body: 'A short text with two open times', label: 'friendly nudge' },
  { head: 'It stops when they', body: '', tags: ['book', 'reply', 'opt out'], label: 'no pestering' },
];

function FollowUpFlow({ paused }: { paused: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState<number | null>(null);
  const [beat, setBeat] = useState(0);
  const f = useRef({ x: 0, y: 0, tx: 0, ty: 0, init: false });

  const rest = () => {
    const c = box.current!.querySelectorAll<HTMLElement>('.gx-flow-step')[1];
    const list = c.parentElement!;
    f.current.tx = list.offsetLeft + c.offsetLeft + c.offsetWidth * 0.52;
    f.current.ty = list.offsetTop + c.offsetTop + c.offsetHeight * 0.84;
    if (!f.current.init) { f.current.x = f.current.tx; f.current.y = f.current.ty; f.current.init = true; }
    if (tag.current) tag.current.style.transform = `translate(${f.current.x}px, ${f.current.y}px)`;
  };
  useEffect(() => {
    const re = () => { f.current.init = false; rest(); };
    const ro = new ResizeObserver(re);
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (paused || hot !== null) return;
    const id = window.setInterval(() => setBeat((b) => b + 1), 1400);
    return () => clearInterval(id);
  }, [paused, hot]);
  useFrame(box, paused, () => {
    const s = f.current;
    s.x += (s.tx - s.x) * 0.12;
    s.y += (s.ty - s.y) * 0.12;
    tag.current!.style.transform = `translate(${s.x}px, ${s.y}px)`;
  });

  return (
    <div className="gx-flow" ref={box}
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        f.current.tx = e.clientX - r.left;
        f.current.ty = e.clientY - r.top;
      }}
      onPointerLeave={() => { setHot(null); rest(); }}
    >
      <ol>
        {FLOW.map((s, i) => (
          <li key={s.head} className={`gx-flow-step${hot === i ? ' is-hot' : ''}`} onPointerEnter={() => setHot(i)}>
            {i > 0 && (
              <span key={hot === null ? `b${beat}` : 'h'} aria-hidden="true"
                className={`gx-wire${!paused && (hot === null ? beat % 2 === i - 1 : i <= hot) ? ' is-live' : ''}`} />
            )}
            <span className="gx-flow-head">{s.head}</span>
            {s.body && <span className="gx-flow-body">{s.body}</span>}
            {s.tags && <span className="gx-tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</span>}
          </li>
        ))}
      </ol>
      <div className="gx-follow" ref={tag} aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M4 3l16 8-7 2-3 7z" /></svg>
        <span>{FLOW[hot ?? 1].label}</span>
      </div>
    </div>
  );
}

const STAGES = [
  { to: 2, text: 'Just visited. Nothing is sent.' },
  { to: 5, text: 'A check-in, if they agreed to texts.' },
  { to: 9, text: 'Due again: offers two open times.' },
  { to: 12, text: 'One last reminder, then it stops.' },
];
const curveY = (t: number) => 0.86 - 0.66 * (t * t * (3 - 2 * t)) - 0.05 * Math.sin(t * Math.PI * 2);
const CURVE = Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${(i / 60) * 600} ${curveY(i / 60) * 260}`).join(' ');

function VisitTimeline() {
  const [m, setM] = useState(6);
  const box = useRef<HTMLDivElement>(null);
  const t = m / 12;
  const stage = STAGES.find((s) => m <= s.to)!;
  const month = Math.round(m);
  const text = `Month ${month}: ${stage.text}`;
  return (
    <div className="gx-time">
      <div className="gx-time-head" aria-hidden="true">
        <span>Months since last visit</span>
        <strong>{month}</strong>
        <span className="gx-time-eg">Example schedule</span>
      </div>
      <div className="gx-time-plot" ref={box}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch') return;
          const r = box.current!.getBoundingClientRect();
          setM(Math.max(0, Math.min(12, ((e.clientX - r.left) / r.width) * 12)));
        }}
        onPointerLeave={(e) => { if (e.pointerType !== 'touch') setM(6); }}
      >
        <svg viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="gxfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5CD6FF" stopOpacity=".28" /><stop offset="1" stopColor="#5CD6FF" stopOpacity="0" /></linearGradient></defs>
          <path d={`${CURVE} L600 260 L0 260 Z`} fill="url(#gxfill)" />
          <path d={CURVE} fill="none" stroke="#fff" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="gx-time-drop" style={{ left: `${t * 100}%`, top: `${curveY(t) * 100}%` }} />
        <span className="gx-time-dot" style={{ left: `${t * 100}%`, top: `${curveY(t) * 100}%` }} />
        <span className={`gx-time-pill${t > 0.5 ? ' is-left' : ''}`} style={{ left: `${t * 100}%`, top: `${curveY(t) * 100}%` }} aria-hidden="true">{stage.text}</span>
        <input type="range" min={0} max={12} step={1} value={month} aria-label="Months since last visit" aria-valuetext={text} onChange={(e) => setM(Number(e.target.value))} />
      </div>
    </div>
  );
}

export default function UseCases({ paused }: { paused: boolean }) {
  return (
    <section className="gx-cases" id="system">
      <span className="gx-pill-tag">
        <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" /></svg></span>
        What it does
      </span>
      <div className="gx-cases-head">
        <h2>One system, <br />four jobs</h2>
        <p>Not a chat box bolted onto your website. We start with answering and booking, then add follow-up and reactivation, and we run it every month.</p>
      </div>
      <div className="gx-cards">
        <Card className="gx-card-a" img={hillImg}>
          <LinkedDiscs paused={paused} />
          <div className="gx-card-text">
            <h3>Answer and book</h3>
            <p>Picks up calls day or night, says it&rsquo;s an AI assistant, and books straight into your calendar.</p>
          </div>
        </Card>
        <Card className="gx-card-b" img={hillImg}>
          <FollowUpFlow paused={paused} />
          <div className="gx-card-text">
            <h3>Follow up</h3>
            <p>People who ask but don&rsquo;t book get texts and emails in your voice. No-shows get a message to rebook.</p>
          </div>
        </Card>
        <Card className="gx-card-c" img={closeImg}>
          <VisitTimeline />
          <div className="gx-card-text">
            <h3>Bring back</h3>
            <p>Invites past patients, clients and customers back when they&rsquo;re due. Only people who agreed to hear from you, with an easy opt-out.</p>
          </div>
        </Card>
      </div>
    </section>
  );
}
