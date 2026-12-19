// Contact form delivery: emails each message via Web3Forms (https://web3forms.com).
// The access key routes submissions to contact@nuvonixlabs.com. It is public by
// design (it can only send to that inbox), so it is safe to keep in client code.
const WEB3FORMS_ACCESS_KEY = '729a9919-86a3-4ee0-b86a-999beb4ec785';
const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15000;

// Basic anti-spam on the browser side. Web3Forms filters spam on its side too.
const PAGE_LOADED_AT = Date.now();
const MIN_FILL_MS = 3000; // a person can't fill in the form faster than this
const COOLDOWN_MS = 30000; // one message per 30 seconds from the same page
let lastSentAt = 0;

/** Name of the hidden field that people never see but form-filling bots fill in. */
export const HONEYPOT_FIELD = 'botcheck';

/**
 * True when a submission looks automated: the hidden honeypot field was
 * filled in, or the form was sent within a few seconds of the page loading.
 * Callers should show the normal success message and send nothing, so bots
 * get no signal.
 */
export function looksAutomated(form: HTMLFormElement | null): boolean {
  if (Date.now() - PAGE_LOADED_AT < MIN_FILL_MS) return true;
  const trap = form?.elements.namedItem(HONEYPOT_FIELD);
  if (trap instanceof HTMLInputElement && (trap.checked || trap.value !== '')) return true;
  return false;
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

  if (!EMAIL_RE.test(email)) {
    throw new Error('Please enter a valid email address.');
  }
  if (Date.now() - lastSentAt < COOLDOWN_MS) {
    throw new Error('Your message was just sent. Please wait a moment before sending another.');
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
        subject: `${source || 'Nuvonix Labs contact form'}: ${name}${organization ? ` (${organization})` : ''}`,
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
