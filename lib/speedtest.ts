// Shared types + helpers for the Cloudflare-powered speed test: a flat result
// shape, per-visitor history backed by localStorage (no account, no backend —
// each browser keeps its own private log), a network-metadata lookup, and the
// display formatters used by the report and history views.

export type SpeedResult = {
  id: string;
  at: number; // epoch ms — when the test finished
  downloadMbps: number | null;
  uploadMbps: number | null;
  idleLatencyMs: number | null; // unloaded latency (ping at rest)
  downLatencyMs: number | null; // loaded latency during download
  upLatencyMs: number | null; // loaded latency during upload
  jitterMs: number | null;
  packetLoss: number | null; // ratio 0..1
  isp: string | null;
  ip: string | null;
  server: string | null; // Cloudflare edge (colo) that served the test
  city: string | null; // visitor's approximate city
  country: string | null; // visitor's country
};

export type NetworkMeta = Pick<SpeedResult, 'isp' | 'ip' | 'server' | 'city' | 'country'>;

export const EMPTY_META: NetworkMeta = {
  isp: null,
  ip: null,
  server: null,
  city: null,
  country: null,
};

const HISTORY_KEY = 'speedtest:history:v1';
const HISTORY_MAX = 20;

const isBrowser = () => typeof window !== 'undefined';

/** Read the visitor's saved tests (newest first). Safe on the server. */
export function loadHistory(): SpeedResult[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SpeedResult[]) : [];
  } catch {
    return [];
  }
}

/** Prepend a result, cap the log, persist, and return the new list. */
export function saveResult(result: SpeedResult): SpeedResult[] {
  const next = [result, ...loadHistory()].slice(0, HISTORY_MAX);
  if (isBrowser()) {
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      /* quota / private mode — the test still shows, it just won't persist */
    }
  }
  return next;
}

export function clearHistory(): SpeedResult[] {
  if (isBrowser()) {
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch {
      /* ignore */
    }
  }
  return [];
}

const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);

// GeoJS: keyless, CORS-enabled IP lookup → ISP (AS org), IP, city, country.
async function fetchGeo(): Promise<Partial<NetworkMeta>> {
  try {
    const res = await fetch('https://get.geojs.io/v1/ip/geo.json', { cache: 'no-store' });
    if (!res.ok) return {};
    const m = (await res.json()) as Record<string, unknown>;
    return {
      isp: str(m.organization_name),
      ip: str(m.ip),
      city: str(m.city),
      country: str(m.country),
    };
  } catch {
    return {};
  }
}

// Cloudflare's trace endpoint (CORS-enabled) → the edge colo that actually
// served the speed test, plus IP/country as a backup for the geo lookup.
async function fetchColo(): Promise<{ server: string | null; ip: string | null; country: string | null }> {
  try {
    const res = await fetch('https://speed.cloudflare.com/cdn-cgi/trace', { cache: 'no-store' });
    if (!res.ok) return { server: null, ip: null, country: null };
    const map: Record<string, string> = {};
    for (const line of (await res.text()).trim().split('\n')) {
      const i = line.indexOf('=');
      if (i > 0) map[line.slice(0, i)] = line.slice(i + 1);
    }
    return { server: str(map.colo), ip: str(map.ip), country: str(map.loc) };
  } catch {
    return { server: null, ip: null, country: null };
  }
}

/**
 * Resolve the visitor's network context for the report: ISP + IP + city from
 * GeoJS, and the Cloudflare edge (colo) that served the test from the trace
 * endpoint. Both are keyless and CORS-enabled, and each fails soft to nulls so
 * a blocked lookup never breaks the result — the report just shows "—".
 */
export async function fetchNetworkMeta(): Promise<NetworkMeta> {
  if (!isBrowser()) return EMPTY_META;
  const [geo, cf] = await Promise.all([fetchGeo(), fetchColo()]);
  return {
    isp: geo.isp ?? null,
    ip: geo.ip ?? cf.ip ?? null,
    server: cf.server ?? null,
    city: geo.city ?? null,
    country: geo.country ?? cf.country ?? null,
  };
}

const positive = (v: number | null | undefined) =>
  typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null;

// packet loss of 0 is valid (and good), so it gets its own non-negative guard.
const nonNegative = (v: number | null | undefined) =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null;

export const bpsToMbps = (v: number | null | undefined) => {
  const n = positive(v);
  return n == null ? null : n / 1e6;
};

export const msValue = (v: number | null | undefined) => positive(v);
export const ratioValue = (v: number | null | undefined) => nonNegative(v);

export const fmtMbps = (v: number | null) => (v == null ? '—' : v.toFixed(2));
export const fmtMs = (v: number | null) => (v == null ? '—' : String(Math.round(v)));
export const fmtPct = (v: number | null) => (v == null ? '—' : `${(v * 100).toFixed(1)}%`);

// History renders only after mount, so locale-dependent formatting here can
// never cause a server/client hydration mismatch.
export function fmtWhen(at: number): string {
  return new Date(at).toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
