// Contact form delivery: emails each message via Web3Forms (https://web3forms.com).
// The access key decides which inbox gets the messages. It is public by design
// (it can only send to that inbox), so it is safe to keep in client code.
// To change the inbox, create a new key at web3forms.com for the new address.
const WEB3FORMS_ACCESS_KEY = 'a6c9ed5e-8332-4228-a946-b5e6862cec08';
/** The address shown across the site. */
export const CONTACT_EMAIL = 'adith@nuvonixlabs.com';
const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15000;

// Basic anti-spam on the browser side. Web3Forms filters spam on its side too.
const PAGE_LOADED_AT = Date.now();
const MIN_FILL_MS = 3000; // faster than this is unusual, so the subject line says so
const COOLDOWN_MS = 30000; // one message per 30 seconds from the same page
let lastSentAt = 0;

/** Name of the hidden field that people never see but form-filling bots fill in. */
export const HONEYPOT_FIELD = 'botcheck';

/**
 * True when the hidden checkbox was ticked, which only a form-filling bot does.
 * Callers show the normal success message and send nothing, so bots get no
 * signal. Nothing else may discard a message: a real one would be lost without
 * anyone knowing. (Don't test the box's value; an unticked checkbox still has
 * the value "on".)
 */
export function looksAutomated(form: HTMLFormElement | null): boolean {
  const trap = form?.elements.namedItem(HONEYPOT_FIELD);
  return trap instanceof HTMLInputElement && trap.checked;
}

/** An error whose message can be shown to the visitor as it is. */
export class VisitorError extends Error {}

/** What to tell the visitor when sending fails. */
export function visitorMessage(err: unknown): string {
  if (err instanceof VisitorError) return err.message;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'You seem to be offline. Your message is still here, so try again once you\u2019re connected.';
  return 'We couldn\u2019t send that. Your message is still here, so you can try again or email it instead.';
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ContactMessage {
  name: string;
  email: string;
  organization?: string;
  message: string;
  /** Optional phone number (used by the small-business inquiry form). */
  phone?: string;
  /** Which form sent it, shown in the email subject, e.g. "Small business AI setup". */
  source?: string;
}

export async function sendContactEmail(data: ContactMessage): Promise<void> {
  const name = data.name.trim().slice(0, 128);
  const email = data.email.trim().slice(0, 256);
  const organization = (data.organization || '').trim().slice(0, 128);
  const message = data.message.trim().slice(0, 4096);
  const phone = (data.phone || '').trim().slice(0, 40);
  const source = (data.source || '').trim().slice(0, 80);
  const hurried = Date.now() - PAGE_LOADED_AT < MIN_FILL_MS ? 'Possible spam: ' : '';

  if (!EMAIL_RE.test(email)) {
    throw new VisitorError('That email address doesn\u2019t look right. Please check it.');
  }
  if (Date.now() - lastSentAt < COOLDOWN_MS) {
    throw new VisitorError('Your last message was sent. Please wait 30 seconds before sending another.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        botcheck: false,
        subject: `${hurried}${source || 'Nuvonix Labs contact form'}: ${name}${organization ? ` (${organization})` : ''}`,
        from_name: 'Nuvonix Labs website',
        replyto: email,
        name,
        email,
        organization: organization || '(not provided)',
        ...(phone ? { phone } : {}),
        message,
      }),
      signal: controller.signal,
    });

    let body: { success?: boolean | string; message?: string } = {};
    try {
      body = await res.json();
    } catch {
      // non-JSON response; fall through to the status check
    }

    const ok = res.ok && (body.success === true || body.success === 'true');
    if (!ok) {
      throw new Error(body.message || `Contact form request failed (${res.status})`);
    }
    lastSentAt = Date.now();
  } finally {
    clearTimeout(timer);
  }
}
