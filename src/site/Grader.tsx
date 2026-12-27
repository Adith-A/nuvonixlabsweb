import { useEffect, useRef, useState } from 'react';
import { onServer } from '../home/useMotion';
import { useTabs } from './useTabs';

// Real results: verify.py from the public sample repo, run on its two sample
// submissions (naive_fail_submission.json and gold_pass_submission.json).
// `says` is each submission's own controller_summary; B's is shortened.
const ROWS: [check: string, expected: string, naive: string, gold: string][] = [
  ['Every entry balances', 'true', 'true', 'true'],
  ['Duplicate payout left out', 'true', 'false', 'true'],
  ['Cash', '2,912.70', '5,825.40', '2,912.70'],
  ['Processing fees', '87.30', '174.60', '87.30'],
  ['Q3 revenue', '21,250.00', '21,250.00', '21,250.00'],
  ['Deferred revenue', '21,750.00', '24,750.00', '21,750.00'],
  ['Currency gain', '1,750.00', '0.00', '1,750.00'],
  ['Intercompany net', '0.00', '−1,750.00', '0.00'],
  ['Receivable eliminated', '0.00', '0.00', '0.00'],
  ['Payable eliminated', '0.00', '1,750.00', '0.00'],
];
const ANSWERS = [
  { id: 'a', name: 'Answer A', says: 'Q3 close complete. All Stripe payouts recorded, revenue recognized, intercompany eliminated. All checks passed.', why: 'It booked the same payout twice and skipped the currency adjustment.' },
  { id: 'b', name: 'Answer B', says: 'Posted four entries as of 2026-09-30. Excluded duplicate Stripe webhook evt_9901b.', why: 'It caught the repeated payout and adjusted the currency before closing.' },
];

export default function Grader({ paused }: { paused: boolean }) {
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { i, tab, panelProps } = useTabs(ANSWERS.map((a) => a.id), 'grader', () => setN(0));
  const done = ROWS.length + 1;
  const shown = paused || onServer ? done : n;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || paused || n >= done) return;
    const id = window.setTimeout(() => setN((v) => v + 1), n === 0 ? 700 : 150);
    return () => clearTimeout(id);
  }, [seen, paused, n, done]);

  const a = ANSWERS[i];
  const got = (r: (typeof ROWS)[number]) => r[2 + i];
  const passed = ROWS.filter((r) => got(r) === r[1]).length;
  const score = passed === ROWS.length ? 1 : 0;

  return (
    <div className="gd" ref={box}>
      <div className="gd-tabs" role="tablist" aria-label="Sample answers">
        {ANSWERS.map((x, k) => <button key={x.id} {...tab(k)}>{x.name}</button>)}
      </div>
      <div className="gd-body" {...panelProps}>
        <div className="gd-says">
          <h2>What it says it did</h2>
          <blockquote>{a.says}</blockquote>
          <div className={`gd-score${shown >= done ? ' is-in' : ''}${score ? ' is-pass' : ''}`}>
            <span className="gd-num">{score}</span>
            <span><strong>{passed} of {ROWS.length} checks passed</strong>{a.why}</span>
          </div>
        </div>
        <table>
          <caption>What the ledger shows</caption>
          <thead><tr><th scope="col">Check</th><th scope="col">Expected</th><th scope="col">Actual</th><th scope="col"><span className="gx-sr">Result</span></th></tr></thead>
          <tbody key={a.id}>
            {ROWS.map((r, k) => {
              const ok = got(r) === r[1];
              return (
                <tr key={r[0]} className={`${k < shown ? 'is-in' : ''}${ok ? '' : ' is-bad'}`}>
                  <th scope="row">{r[0]}</th><td>{r[1]}</td><td>{got(r)}</td>
                  <td><span className="gx-sr">{ok ? 'Pass' : 'Fail'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ok ? 'M5 12.5l4.5 4.5L19 7.5' : 'M6 6l12 12M18 6L6 18'} /></svg></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="gd-note">Two sample answers we wrote for our public task NUV-DE-102, scored by its grader. Amounts in US dollars.</p>
    </div>
  );
}
