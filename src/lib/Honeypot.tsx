import { HONEYPOT_FIELD } from './contact';

// A checkbox that people never see or reach by keyboard, and screen readers
// skip. Form-filling bots tick it, which marks the submission as spam.
export default function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>
        Leave this box unchecked
        <input type="checkbox" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
