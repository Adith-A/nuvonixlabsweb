import { useEffect, useRef, useState } from 'react';
import { onServer } from './useMotion';

// Pick a business type and watch an example call. The scripts are written for
// this page and labelled as examples.

type Line = [who: 'ai' | 'caller', text: string];
const TYPES: { id: string; name: string; line: string; points: string[]; call: Line[]; result: string }[] = [
  {
    id: 'dental',
    name: 'Dental & implants',
    line: 'The implant patient who calls after work.',
    points: ['Answers new-patient and implant calls after hours', 'Books consults and cleanings', 'Recalls patients who are overdue'],
    call: [
      ['ai', 'Thanks for calling. I’m the office’s AI assistant, and this call may be recorded. How can I help?'],
      ['caller', 'I’m missing a tooth and want to ask about implants.'],
      ['ai', 'I can book you a consult for that. Is Thursday at 10:30 or Friday at 2 better?'],
      ['caller', 'Thursday.'],
      ['ai', 'You’re set for Thursday at 10:30. I’ll text you the address.'],
    ],
    result: 'Consult booked, Thursday 10:30',
  },
  {
    id: 'surgery',
    name: 'Plastic surgery & med spas',
    line: 'The consult that needs a few days to decide.',
    points: ['Replies to consult inquiries in minutes', 'Follows up on people who asked about pricing', 'Brings back past clients for their next treatment'],
    call: [
      ['ai', 'Thanks for calling. I’m the practice’s AI assistant, and this call may be recorded. How can I help?'],
      ['caller', 'How does a rhinoplasty consult work?'],
      ['ai', 'You’d meet the surgeon for about 45 minutes and go over your goals. Want me to check open times?'],
      ['caller', 'I need to think about it.'],
      ['ai', 'Of course. Can I text you two open times tomorrow?'],
      ['caller', 'Sure, that works.'],
    ],
    result: 'Follow-up text set for tomorrow',
  },
  {
    id: 'law',
    name: 'Injury & law firms',
    line: 'The case that calls three firms in a row.',
    points: ['Answers potential-client calls 24/7', 'Collects case basics for your intake team', 'Books consultations, never gives legal advice'],
    call: [
      ['ai', 'Thanks for calling. I’m the firm’s AI assistant, and this call may be recorded. How can I help?'],
      ['caller', 'I got rear-ended this afternoon.'],
      ['ai', 'I’m sorry to hear that. Does anyone need emergency care right now?'],
      ['caller', 'No, I’m home.'],
      ['ai', 'I can’t give legal advice, but I can take the basics and book you with the firm. Does 9 tomorrow work?'],
      ['caller', 'Yes, please.'],
    ],
    result: 'Consult booked, details sent to intake',
  },
  {
    id: 'home',
    name: 'HVAC & roofing',
    line: 'The furnace that quits at 10 at night.',
    points: ['Picks up emergency and after-hours calls', 'Books estimates and service visits', 'Follows up on quotes that haven’t been signed'],
    call: [
      ['ai', 'Thanks for calling. I’m the company’s AI assistant, and this call may be recorded. How can I help?'],
      ['caller', 'Our furnace quit and it’s freezing in here.'],
      ['ai', 'Do you smell gas? If so, leave the house and call 911 or your gas company first.'],
      ['caller', 'No, no gas smell.'],
      ['ai', 'Okay. I’m connecting you to the on-call technician now.'],
    ],
    result: 'Sent to the on-call technician',
  },
];

export default function Examples({ paused }: { paused: boolean }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = TYPES[i];
  const total = t.call.length + 1;
  const lines = paused || onServer ? total : n;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || paused || n >= total) return;
    const id = window.setTimeout(() => setN((v) => v + 1), n === 0 ? 250 : 950);
    return () => clearTimeout(id);
  }, [seen, paused, n, total]);

  const pick = (k: number, focus = false) => {
    const next = (k + TYPES.length) % TYPES.length;
    setI(next);
    setN(0);
    if (focus) tabs.current[next]?.focus();
  };

  return (
    <section className="gx-wrap gx-examples" id="industries">
      <div className="gx-head">
        <h2>Pick your business. <br />Watch it take a call.</h2>
        <p>Built for businesses where one new patient, case or job can be worth thousands.</p>
      </div>
      <div className="gx-tabs" role="tablist" aria-label="Type of business">
        {TYPES.map((x, k) => (
          <button key={x.id} ref={(el) => { tabs.current[k] = el; }} type="button" role="tab" id={`tab-${x.id}`} aria-selected={k === i} aria-controls="call-panel" tabIndex={k === i ? 0 : -1}
            onClick={() => pick(k)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); pick(i + 1, true); }
              if (e.key === 'ArrowLeft') { e.preventDefault(); pick(i - 1, true); }
              if (e.key === 'Home') { e.preventDefault(); pick(0, true); }
              if (e.key === 'End') { e.preventDefault(); pick(TYPES.length - 1, true); }
            }}
          >{x.name}</button>
        ))}
      </div>
      <div className="gx-call" id="call-panel" role="tabpanel" aria-labelledby={`tab-${t.id}`}>
        <div className="gx-call-side">
          <h3>{t.line}</h3>
          <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="gx-call-live" ref={box}>
          <div className="gx-call-top">
            <span className={`gx-wave${paused || lines >= total ? ' is-quiet' : ''}`} aria-hidden="true">{Array.from({ length: 22 }, (_, k) => <i key={k} style={{ animationDelay: `${(k * 137) % 900}ms`, height: `${30 + ((k * 53) % 70)}%` }} />)}</span>
            <span>Example call</span>
          </div>
          <ol key={t.id}>
            {t.call.map(([who, text], k) => (
              <li key={k} className={`is-${who}${k < lines ? ' is-in' : ''}`}>
                <span className="gx-sr">{who === 'ai' ? 'AI assistant: ' : 'Caller: '}</span>
                {text}
              </li>
            ))}
          </ol>
          <div className={`gx-result${lines >= total ? ' is-in' : ''}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            {t.result}
          </div>
        </div>
      </div>
    </section>
  );
}
