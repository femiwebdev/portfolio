import { NextResponse } from 'next/server';
import { clientIp, isJson, oneLine, rateLimit, readCapped, sameOrigin, turnstileOk } from '@/lib/guard';

export const dynamic = 'force-dynamic';

const MAX_BODY = 12_000; // bytes
const isEmail = (s: string) => /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(s);
const KINDS = new Set([
  'Website or web app',
  'Brand identity',
  'Campaign or social graphics',
  'Print and collateral',
  'Something else',
]);

// Provider failures answer 503, not 502: Cloudflare sits in front of the site and swaps
// any 502/504 from the origin for its own "error code: 502" page, which hides this message.
const SEND_FAILED = 503;

const fail = (status: number, error: string, headers?: HeadersInit) =>
  NextResponse.json({ ok: false, error }, { status, headers });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Requests must come from this site.');
  if (!isJson(req)) return fail(415, 'The form data could not be read. Refresh the page and try again.');

  const limit = rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000);
  if (!limit.ok) {
    return fail(429, 'Too many messages in a short time. Wait a few minutes, or message me on WhatsApp.', {
      'Retry-After': String(limit.retryAfter),
    });
  }

  const raw = await readCapped(req, MAX_BODY);
  if (raw === null) return fail(413, 'That message is too long. Keep it under 5,000 characters.');

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('not an object');
  } catch {
    return fail(400, 'The form data could not be read. Refresh the page and try again.');
  }

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');
  const name = oneLine(str('name')).slice(0, 100);
  const email = oneLine(str('email')).slice(0, 254);
  const message = str('message').trim();
  const kind = KINDS.has(str('kind')) ? str('kind') : 'Something else';
  const elapsed = typeof body.elapsed === 'number' ? body.elapsed : 0;

  // bots get a fake success so they learn nothing
  if (str('website') || elapsed < 3000) return NextResponse.json({ ok: true });

  if (!(await turnstileOk(str('cf-turnstile-response'), clientIp(req)))) {
    return fail(403, 'Please complete the human check and send again.');
  }

  if (!name || !isEmail(email) || message.length < 10 || message.length > 5000) {
    return fail(422, 'Add your name, a valid email and a message between 10 and 5,000 characters.');
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error('[contact] email provider is not configured');
    return fail(503, 'The contact form is offline right now. Message me on WhatsApp instead.');
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry: ${kind} from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nType: ${kind}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('[contact] provider rejected message', res.status, await res.text());
      return fail(SEND_FAILED, 'Message not sent. Try again, or message me on WhatsApp.');
    }
  } catch (err) {
    console.error('[contact] provider unreachable', err);
    return fail(SEND_FAILED, 'Message not sent. Try again, or message me on WhatsApp.');
  }

  return NextResponse.json({ ok: true });
}
