import { useState } from 'react';

// Example rules only. The real policy is written with each client.
const ITEMS = [
  { q: 'A blank engagement letter', v: 'yes', a: 'Fine. There’s no client information in it.' },
  { q: 'Notes from a client meeting', v: 'ask', a: 'Only in the business account we set up, never in a personal login.' },
  { q: 'A client’s tax return', v: 'no', a: 'Stop. Tax return data may need the client’s signed consent first.' },
  { q: 'Your bank login', v: 'no', a: 'Never. Passwords don’t go into any AI tool.' },
  { q: 'A reply to a scheduling email', v: 'yes', a: 'Fine. Read it over before you send it.' },
] as const;
const WORD = { yes: 'Go ahead', ask: 'With care', no: 'Don’t' };

export default function PolicyCheck() {
  const [i, setI] = useState(2);
  const it = ITEMS[i];
  return (
    <div className="pc">
      <h3>Can I put this into AI?</h3>
      <p className="pc-sub">Your policy should answer that in one look. Tap one.</p>
      <div className="pc-items" role="group" aria-label="Things someone might put into an AI tool">
        {ITEMS.map((x, k) => (
          <button key={x.q} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{x.q}</button>
        ))}
      </div>
      <div className={`pc-answer is-${it.v}`} aria-live="polite">
        <strong key={it.q}>{WORD[it.v]}</strong>
        <p>{it.a}</p>
      </div>
      <p className="pc-eg">Example rules. We write yours with you.</p>
    </div>
  );
}
