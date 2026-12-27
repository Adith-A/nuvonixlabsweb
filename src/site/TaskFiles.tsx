import { useTabs } from './useTabs';

// Excerpts are copied from the public sample repo.
const PARTS = [
  {
    id: 'room', name: 'Source files', file: 'data_room/stripe_payouts.csv',
    title: 'Raw records, not a tidy summary',
    text: 'A ledger extract, a payout export and a legal memo. The model has to read all three and reconcile them. Here, one payout shows up twice, and the prompt never mentions it.',
    code: 'event_id,payout_date,customer,gross_charge_usd,…\nevt_9901a,2026-09-15,Vanguard Logistics,3000.00,…\nevt_9901b,2026-09-15,Vanguard Logistics,3000.00,…',
  },
  {
    id: 'prompt', name: 'Prompt', file: 'prompt.md',
    title: 'Clear instructions, no hints',
    text: 'The role, the accounts it may post to and the exact output format. It doesn’t reveal the answers, the traps or the expected balances.',
    code: 'Treat the source files as raw system exports:\ndo not assume every row is valid or should be\nposted without review.',
  },
  {
    id: 'key', name: 'Answer key', file: 'verifier.json',
    title: 'The right numbers, to the cent',
    text: 'Ten checks with exact expected values. Amounts are compared as whole cents, so rounding can’t blur a pass or a fail.',
    code: '"recomputed_acct_1010_cash_delta_usd": 2912.70,\n"recomputed_acct_6050_stripe_fee_usd": 87.30,\n"recomputed_acct_4000_q3_revenue_usd": 21250.00,',
  },
  {
    id: 'grader', name: 'Grader', file: 'verify.py',
    title: 'It rebuilds the books and ignores the story',
    text: 'The grader posts the model’s journal entries to a fresh ledger and compares the result with the answer key. The score is 1 or 0, ready for a training loop. It needs Python 3.8 or later and nothing else.',
    code: 'python3 verify.py path/to/agent_output.json\necho "reward=$(( $? == 0 ? 1 : 0 ))"',
  },
];

export default function TaskFiles() {
  const { i, tab, panelProps } = useTabs(PARTS.map((p) => p.id), 'task-part');
  const p = PARTS[i];
  return (
    <>
      <div className="gx-tabs" role="tablist" aria-label="Parts of a task">
        {PARTS.map((x, k) => <button key={x.id} {...tab(k)}>{x.name}</button>)}
      </div>
      <div className="tf" {...panelProps}>
        <div className="tf-text"><h3>{p.title}</h3><p>{p.text}</p></div>
        <figure>
          <figcaption>{p.file}</figcaption>
          <pre tabIndex={0} role="region" aria-label={`Excerpt from ${p.file}`}><code>{p.code}</code></pre>
        </figure>
      </div>
    </>
  );
}
