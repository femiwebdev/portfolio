import { NextResponse } from 'next/server';
import { clientIp, oneLine, rateLimit, sameOrigin } from '@/lib/guard';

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

const fail = (status: number, error: string, headers?: HeadersInit) =>
  NextResponse.json({ ok: false, error }, { status, headers });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, 'Requests must come from this site.');

  const limit = rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000);
  if (!limit.ok) {
    return fail(429, 'Too many messages in a short time. Wait a few minutes, or email me directly.', {
      'Retry-After': String(limit.retryAfter),
    });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, 'That message is too long. Keep it under 5,000 characters.');

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, 'The form data could not be read. Refresh the page and try again.');
  }

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');
  const name = oneLine(str('name')).slice(0, 100);
  const email = oneLine(str('email')).slice(0, 254);
  const message = str('message').trim();
  const kind = KINDS.has(str('kind')) ? str('kind') : 'Something else';
  const elapsed = typeof body.elapsed === 'number' ? body.elapsed : 0;

  // Spam traps: a filled honeypot or a sub-3-second submit gets a fake success,
  // so bots learn nothing.
  if (str('website') || elapsed < 3000) return NextResponse.json({ ok: true });

  if (!name || !isEmail(email) || message.length < 10 || message.length > 5000) {
    return fail(422, 'Add your name, a valid email and a message between 10 and 5,000 characters.');
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error('[contact] email provider is not configured');
    return fail(503, 'The contact form is offline right now. Email me directly instead.');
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
      // provider detail stays in server logs, never in the response
      console.error('[contact] provider rejected message', res.status, await res.text());
      return fail(502, 'Message not sent. Try again, or email me directly.');
    }
  } catch (err) {
    console.error('[contact] provider unreachable', err);
    return fail(502, 'Message not sent. Try again, or email me directly.');
  }

  return NextResponse.json({ ok: true });
}
