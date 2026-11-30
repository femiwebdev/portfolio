import { NextResponse } from 'next/server';
import { clientIp, rateLimit, sameOrigin } from '@/lib/guard';

export const dynamic = 'force-dynamic';

const KEY = 'site_total_views';

/**
 * Site-wide visit counter backed by a locked-down Supabase table. Talks to
 * PostgREST directly with the server-only key, so no Supabase SDK ships and no
 * public key exists. Fails soft to `{ views: null }` when not configured.
 */
async function supabase(path: string, init?: RequestInit) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...init?.headers },
    cache: 'no-store',
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error(`supabase ${res.status}`);
  return res.json();
}

const reply = (views: number | null) =>
  NextResponse.json({ views }, { headers: { 'Cache-Control': 'no-store' } });

export async function GET() {
  try {
    const rows = (await supabase(`site_counters?key=eq.${KEY}&select=value`)) as { value: number }[] | null;
    return reply(rows?.[0]?.value ?? null);
  } catch (err) {
    console.error('[views] read failed', err);
    return reply(null);
  }
}

export async function POST(req: Request) {
  // Only count same-site page views, and at most 30 per IP per hour — the old
  // server action could be replayed in a loop to inflate the number forever.
  if (!sameOrigin(req)) return reply(null);
  if (!rateLimit(`views:${clientIp(req)}`, 30, 60 * 60_000).ok) return GET();
  try {
    const value = await supabase('rpc/increment_site_counter', {
      method: 'POST',
      body: JSON.stringify({ counter_key: KEY }),
    });
    return reply(typeof value === 'number' ? value : null);
  } catch (err) {
    console.error('[views] increment failed', err);
    return reply(null);
  }
}
