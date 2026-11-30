import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';
// Cloudflare Turnstile is optional: its origins are only allowed when a site key is set.
const turnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
const TURNSTILE = 'https://challenges.cloudflare.com';

// Content-Security-Policy. Static (header-based) so every page can stay
// statically rendered. 'unsafe-inline' on scripts is needed for Next's inline
// hydration payload without nonces; see README "Security" for the nonce upgrade.
// Everything else is deny-by-default and listed explicitly.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://va.vercel-scripts.com${turnstile ? ` ${TURNSTILE}` : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'none'",
  // same-origin APIs + Vercel Analytics (+ Turnstile when enabled); nothing else may be fetched
  `connect-src 'self' https://va.vercel-scripts.com${turnstile ? ` ${TURNSTILE}` : ''}`,
  `frame-src ${turnstile ? TURNSTILE : "'none'"}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  // other sites may not embed our files (images, fonts, scripts) in their pages;
  // social crawlers fetch Open Graph images server-side, so previews still work
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'Origin-Agent-Cluster', value: '?1' },
  { key: 'X-DNS-Prefetch-Control', value: 'off' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  {
    key: 'Permissions-Policy',
    value:
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), hid=(), ' +
      'magnetometer=(), gyroscope=(), accelerometer=(), display-capture=(), browsing-topics=(), interest-cohort=()',
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
  },
  // the old speed-test page is gone; send old links home instead of to a 404
  async redirects() {
    return [{ source: '/speed', destination: '/', permanent: true }];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // API responses are never cached by browsers or shared caches
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }] },
    ];
  },
};

export default nextConfig;
