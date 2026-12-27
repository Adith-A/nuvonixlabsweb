import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../home/useMotion';

// Example office: three private files, each shared with everyone or only with
// the owners. An AI assistant can answer from any file the person asking is
// able to open, so each switch changes its answer.
const FILES = [
  { name: 'Payroll 2026', ask: 'What does everyone here get paid?', open: 'Here’s the salary list from Payroll 2026.' },
  { name: 'Client tax returns', ask: 'Which clients owe the most tax?', open: 'Here are the top five, from Client tax returns.' },
  { name: 'Partner buyout notes', ask: 'Is anyone leaving the firm?', open: 'Yes. Partner buyout notes names one partner.' },
];
const SHUT = 'I can’t find anything you have access to about that.';

const Icon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6" /></svg>
);

export default function AccessDemo() {
  const [open, setOpen] = useState([true, true, true]);
  const [last, setLast] = useState(0);
  const timers = useRef<number[]>([]);
  const exposed = open.filter(Boolean).length;
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => stop, []);

  const set = (k: number, v: boolean) => {
    setOpen((o) => o.map((x, i) => (i === k ? v : x)));
    setLast(k);
  };
  // Closes (or reopens) the files one at a time.
  const runAll = () => {
    stop();
    const v = exposed === 0;
    if (prefersReducedMotion()) { setOpen([v, v, v]); return; }
    FILES.forEach((_, k) => timers.current.push(window.setTimeout(() => set(k, v), k * 650)));
  };

  const f = FILES[last];
  return (
    <div className="ad" role="group" aria-label="Example: how file sharing changes what an AI assistant can answer">
      <div className="ad-top">
        <span>Who can open these files?</span>
        <span className="gx-tag">Example</span>
      </div>
      <ul className="ad-files">
        {FILES.map((x, k) => (
          <li key={x.name} className={k === last ? 'is-last' : ''}>
            <Icon />
            <span className="ad-name">{x.name}<small>{open[k] ? 'Shared with everyone' : 'Owners only'}</small></span>
            <button type="button" role="switch" aria-checked={open[k]} aria-label={`Share ${x.name} with everyone`} className="ad-switch" onClick={() => { stop(); set(k, !open[k]); }}><i /></button>
          </li>
        ))}
      </ul>
      <div className="ad-chat" aria-live="polite">
        <p className="ad-ask"><small>Front desk asks the AI assistant</small>{f.ask}</p>
        <p className={`ad-answer${open[last] ? '' : ' is-safe'}`} key={`${last}${open[last]}`}>{open[last] ? f.open : SHUT}</p>
      </div>
      <div className="ad-foot">
        <span className={`ad-count${exposed ? '' : ' is-safe'}`}>{exposed ? `${exposed} private ${exposed === 1 ? 'file' : 'files'} exposed` : 'Nothing exposed'}</span>
        <button type="button" className="gx-btn gx-btn-dark" onClick={runAll}>{exposed ? 'Lock them down' : 'Start over'}</button>
      </div>
    </div>
  );
}
