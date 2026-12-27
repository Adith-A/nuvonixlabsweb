import { useEffect, useRef, useState } from 'react';
import { onServer } from './useMotion';
import Logo from '../Logo';

// An example of how one inquiry moves through the system. It is an
// illustration, not a screenshot of client software, and is labelled that way.

type Step = { kind: string; text: string; happens: string; decide: string };
type Job = { id: string; name: string; title: string; steps: [Step, Step, Step] };

const JOBS: Job[] = [
  {
    id: 'answer',
    name: 'Answer',
    title: 'A call after closing time',
    steps: [
      { kind: 'Call comes in', text: 'New caller, 8:42 PM', happens: 'It picks up in your business’s name and says it’s an AI assistant.', decide: 'Which calls it covers' },
      { kind: 'Urgent', text: 'Urgent? Sent to a person', happens: 'Callers who ask for a person are transferred, or get a message taken.', decide: 'What counts as urgent' },
      { kind: 'Answer', text: 'Questions answered, details taken', happens: 'It uses only the answers you approve.', decide: 'What it can say' },
    ],
  },
  {
    id: 'book',
    name: 'Book',
    title: 'From question to appointment',
    steps: [
      { kind: 'Ready to book', text: 'Caller wants a consult', happens: 'It checks your calendar for open times while they’re on the line.', decide: 'Which visits it can book' },
      { kind: 'Confirm', text: 'Confirmation text sent', happens: 'They get the time and place by text, then a reminder.', decide: 'When reminders go out' },
      { kind: 'Book', text: 'Time held on your calendar', happens: 'The appointment lands in the calendar you already use.', decide: 'Your open hours' },
    ],
  },
  {
    id: 'follow',
    name: 'Follow up',
    title: 'Asked, but didn’t book',
    steps: [
      { kind: 'No booking yet', text: 'Asked about a consult', happens: 'The inquiry goes into a follow-up plan instead of being forgotten.', decide: 'Who gets followed up' },
      { kind: 'Stop', text: 'Stops on a reply or opt-out', happens: 'A reply goes to your team. An opt-out ends the texts.', decide: 'Who takes over' },
      { kind: 'Follow up', text: 'A text the next day', happens: 'A short, friendly message with two open times.', decide: 'How often, and the wording' },
    ],
  },
  {
    id: 'back',
    name: 'Bring back',
    title: 'Due for another visit',
    steps: [
      { kind: 'Due again', text: 'Past patient, agreed to texts', happens: 'Only people who agreed to hear from you are included.', decide: 'Who’s on the list' },
      { kind: 'Opt out', text: 'Reply STOP ends it', happens: 'Every campaign text includes an easy way out.', decide: 'How many reminders' },
      { kind: 'Invite', text: 'Offers two open times', happens: 'They can book by replying.', decide: 'The offer and timing' },
    ],
  },
];

const JOB_ICONS = [
  'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 2.8-1.7 3.4a16 16 0 0 0 6 6l3.4-1.7 2.8.7a2 2 0 0 1 1.7 2z',
  'M3 6h18v15H3zM3 10h18M8 3v5M16 3v5M9 15l2 2 4-4',
  'M21 12a9 9 0 1 1-3-6.7M21 3v6h-6',
  'M9 14l-5-5 5-5M4 9h10a6 6 0 0 1 0 12h-3',
];

type Pos = { x: number; y: number };
const WIDE: Pos[] = [{ x: 3.4, y: 9.4 }, { x: 31, y: 8.4 }, { x: 33.4, y: 16.2 }];
const MID: Pos[] = [{ x: 1.8, y: 9.4 }, { x: 27.4, y: 8.4 }, { x: 30, y: 16.2 }];
const NARROW: Pos[] = [{ x: 1.8, y: 6.6 }, { x: 11, y: 17 }, { x: 15.4, y: 22.4 }];
const SIZE = [{ w: 21, h: 8 }, { w: 25.5, h: 3.8 }, { w: 23, h: 8 }];

function link(a: Pos, b: Pos, bi: number) {
  const ty = b.y + SIZE[bi].h / 2;
  const sx = a.x + SIZE[0].w;
  const sy = a.y + SIZE[0].h / 2;
  if (b.x > sx + 1.5) {
    const m = (sx + b.x) / 2;
    return `M${sx} ${sy} C${m} ${sy} ${m} ${ty} ${b.x} ${ty}`;
  }
  const dx = a.x + 3 + bi;
  const top = a.y + SIZE[0].h;
  return `M${dx} ${top} C${dx} ${ty} ${dx} ${ty} ${b.x} ${ty}`;
}

const layout = () => (onServer ? WIDE : window.matchMedia('(max-width: 640px)').matches ? NARROW : window.matchMedia('(max-width: 1100px)').matches ? MID : WIDE);

export default function WorkflowBoard({ paused }: { paused: boolean }) {
  const [job, setJob] = useState(0);
  const [pos, setPos] = useState<Pos[]>(layout);
  const [zoom, setZoom] = useState(100);
  const [sel, setSel] = useState(0);
  const [held, setHeld] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const [running, setRunning] = useState<number | null>(null);
  const area = useRef<HTMLDivElement>(null);
  const drag = useRef<{ i: number; px: number; py: number; from: Pos } | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const mqs = [640, 1100].map((w) => window.matchMedia(`(max-width: ${w}px)`));
    const on = () => setPos(layout());
    mqs.forEach((m) => m.addEventListener('change', on));
    return () => {
      mqs.forEach((m) => m.removeEventListener('change', on));
      timers.current.forEach(clearTimeout);
    };
  }, []);

  // --u, the design unit, is this element's font size.
  const unit = () => parseFloat(getComputedStyle(area.current!).fontSize);

  const move = (i: number, x: number, y: number) => {
    const u = unit();
    const maxX = area.current!.clientWidth / u / (zoom / 100) - SIZE[i].w - 0.6;
    const maxY = area.current!.clientHeight / u / (zoom / 100) - SIZE[i].h - 0.6;
    setPos((p) => p.map((q, k) => (k === i ? { x: Math.max(0.6, Math.min(maxX, x)), y: Math.max(0.6, Math.min(maxY, y)) } : q)));
  };

  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [0, 2, 1].map((s, n) => window.setTimeout(() => { setRunning(s); setSel(s); }, n * 1100));
    timers.current.push(window.setTimeout(() => setRunning(null), 3400));
  };

  const current = JOBS[job];
  const detail = current.steps[sel];

  return (
    <div className={`gx-board${onServer ? ' is-built' : ''}`} role="group" aria-label="Interactive example of how the system handles an inquiry">
      <div className="gx-side">
        <div className="gx-side-brand">
          <Logo />
        </div>
        <div className="gx-side-label">Four jobs</div>
        <div className="gx-side-list">
          {JOBS.map((j, i) => (
            <button
              key={j.id}
              type="button"
              aria-pressed={i === job}
              className="gx-side-btn"
              onClick={() => {
                setJob(i);
                setSel(0);
                setRunning(null);
                timers.current.forEach(clearTimeout);
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={JOB_ICONS[i]} /></svg>
              {j.name}
            </button>
          ))}
        </div>
      </div>

      <div className="gx-work" ref={area}>
        <div className="gx-bar">
          <strong>{current.title}</strong>
          <span className="gx-tag">Example</span>
          <button type="button" className="gx-run" onClick={run}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
            Run it
          </button>
        </div>

        <div className="gx-stage" style={{ transform: `scale(${zoom / 100})` }}>
          <svg className={`gx-links${paused ? ' is-still' : ''}`} viewBox="0 0 80 40" aria-hidden="true">
            <path d={link(pos[0], pos[1], 1)} className={running === 1 ? 'is-on' : ''} />
            <path d={link(pos[0], pos[2], 2)} className={running === 2 ? 'is-on' : ''} />
          </svg>
          {current.steps.map((s, i) => (
            <button
              key={i}
              type="button"
              className={`gx-step gx-step-${i}${held === i ? ' is-held' : ''}${sel === i ? ' is-sel' : ''}${running === i ? ' is-run' : ''}`}
              style={{ left: `calc(var(--u) * ${pos[i].x})`, top: `calc(var(--u) * ${pos[i].y})`, width: `calc(var(--u) * ${SIZE[i].w})`, height: `calc(var(--u) * ${SIZE[i].h})` }}
              aria-pressed={sel === i}
              aria-describedby="gx-step-help"
              onClick={() => setSel(i)}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { i, px: e.clientX, py: e.clientY, from: pos[i] };
                setHeld(i);
                setSel(i);
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!d || d.i !== i) return;
                const k = unit() * (zoom / 100);
                const dx = (e.clientX - d.px) / k;
                const dy = (e.clientY - d.py) / k;
                if (Math.abs(dx) + Math.abs(dy) > 0.4) setTouched(true);
                move(i, d.from.x + dx, d.from.y + dy);
              }}
              onPointerUp={() => { drag.current = null; setHeld(null); }}
              onPointerCancel={() => { drag.current = null; setHeld(null); }}
              onKeyDown={(e) => {
                const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
                if (!k) return;
                e.preventDefault();
                setTouched(true);
                move(i, pos[i].x + k[0], pos[i].y + k[1]);
              }}
            >
              {i === 1 ? (
                <>
                  <span className="gx-dot" aria-hidden="true" />
                  <span>{s.text}</span>
                </>
              ) : (
                <>
                  <span className="gx-step-head">{s.kind}</span>
                  <span className="gx-step-body">{s.text}</span>
                </>
              )}
            </button>
          ))}
        </div>

        <span id="gx-step-help" className="gx-sr">Arrow keys move this step.</span>

        <div className="gx-zoom">
          <button type="button" aria-label="Zoom out" disabled={zoom <= 60} onClick={() => setZoom((z) => z - 10)}>−</button>
          <span>{zoom}%</span>
          <button type="button" aria-label="Zoom in" disabled={zoom >= 110} onClick={() => setZoom((z) => z + 10)}>+</button>
          <button type="button" aria-label="Reset the layout" onClick={() => { setPos(layout()); setZoom(100); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={JOB_ICONS[3]} /></svg>
          </button>
        </div>
        <span className={`gx-hint${touched ? ' is-gone' : ''}`} aria-hidden="true">Drag the steps</span>

        <div className="gx-panel" aria-live="polite">
          <div className="gx-panel-head">{detail.kind}</div>
          <div className="gx-panel-label">What happens</div>
          <p>{detail.happens}</p>
          <div className="gx-panel-label">You decide</div>
          <p className="gx-field">{detail.decide}</p>
        </div>
      </div>
    </div>
  );
}
