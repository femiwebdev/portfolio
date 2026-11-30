# femibuilds — Solomon Olagoroye Oluwafemi

One portfolio for both halves of the work: software engineering (the dark,
kinetic-type "code" lens) and graphic design (the warm editorial "paper" lens).
It merges `OSO_Portfolio` (Next.js + Sanity + Supabase) and `graphicdznport`
(a static one-pager) into a single fast, static-first Next.js 16 site.

The signature: the green LED under the sofa in the portrait carries on as a
mint light line across the hero and becomes the divider into the site.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run typecheck
npm run images       # re-generate /public/design + portrait/icons from assets/source
```

No env file is needed to run. Copy `.env.example` to `.env.local` to switch on
the contact form (Resend) and the visit counter (Supabase).

## Map

```
app/
  (site)/            all pages share nav, footer, motion, preloader
    page.tsx         home: hero + underglow, two lenses, clients
    work/            engineering case studies        (dark shell)
    design/          gallery + lightbox + process    (paper shell, via body:has(.paper-page))
    about/           bio, services, timeline, FAQ, contact form
    blog/            writing
    speed/           Cloudflare speed test
  api/contact        hardened Resend relay
  api/views          visit counter (server-only Supabase key)
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.png
content/             site.ts (identity + contact), entries.ts (projects, posts), design.ts (gallery)
components/          KineticHeadline, MotionProvider, DesignGallery, Portrait, …
lib/guard.ts         rate limit, same-origin check, header-injection guard
assets/source/       original, full-size images (not served)
supabase/            locked-down counter schema
```

Add design work: drop the file in `assets/source/work`, run `npm run images`,
add an entry to `content/design.ts`. Edit your email, phones and socials once
in `content/site.ts`.

## What changed from the two old sites

| Area | Before | Now |
| --- | --- | --- |
| Rendering | Every page dynamic (footer read Supabase per request) | 24 of 26 routes static; counter fetched client-side |
| Design images | 35 MB of PNG/JPEG (one mug was 13 MB), served raw | 2 MB WebP, plus AVIF/WebP resizing via `next/image` |
| Graphic site runtime | 69 KB generated `support.js` + DS bundle needing `window.React` to template a static page | Plain server components |
| Broken links | `uploads/headshot.jpeg` didn't exist (favicon, OG image, hero all broken); canonical pointed at `./Portfolio.html` | Real icon, generated OG image, correct canonicals |
| CMS | Sanity 5 + styled-components + a Vite studio, used only as a fallback to local data | Typed content files, no CMS runtime |
| Next.js | 15, sync `params` (removed in 16), `params: any` | 16.4, typed async `PageProps` |
| Preloader | Mounted twice, replayed on every load | Once per session, skippable, off for reduced motion |
| Accessibility | No skip link, no visible focus style, form without labels | Skip link, focus ring in both shells, labelled form, `aria-current` |
| SEO | Basic metadata | sitemap, robots, manifest, OG image, JSON-LD `Person` |
| Placeholder links | LinkedIn and X pointed at their home pages | Removed until real profiles are added |

## Security

**Rotate leaked keys now.** In `OSO_Portfolio`, commit `a8e79db` ("Update .env
file") committed a real `RESEND_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` into
`.env.example`, and that repo is on GitHub. Deleting the file does not remove
them from history. Revoke both in the Resend and Supabase dashboards, then
optionally purge history with `git filter-repo` or BFG. The service-role key
bypasses all database security.

What this version does:

- **Headers** (`next.config.ts`): CSP (`frame-ancestors 'none'`, `object-src 'none'`,
  `base-uri`/`form-action 'self'`, explicit `connect-src` for the speed test), HSTS
  with preload, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`,
  COOP, and no `X-Powered-By`.
- **Contact API**: same-origin check, 12 KB body cap, length limits, 5 messages per
  10 minutes per IP, honeypot field, and a time-to-submit trap (bots get a fake
  success). CR/LF are stripped from anything that reaches an email header, and
  provider errors go to server logs instead of the browser (the old route echoed
  Resend's raw response and your env var names).
- **Visit counter**: the old public server action could be replayed in a loop to
  inflate the count forever. The old table also had RLS off, so anyone with the
  public anon key could rewrite it. Now RLS is on with no policies, anon access is
  revoked, the RPC is executable by `service_role` only, there is no public
  Supabase key at all, and POSTs are same-origin and rate-limited.
- **Rendering**: link hrefs in content are allowlisted (no `javascript:`), and JSON-LD escapes `<`.
- **Git**: `.gitignore` now blocks every `.env*` file except the template.

Next steps, in order of value:

1. **Global rate limits**: the in-memory limiter applies per instance. Add a Vercel
   Firewall rule (for example 10 requests/min/IP on `/api/contact`) for a hard global limit.
2. **Bot protection**: put Vercel BotID or Cloudflare Turnstile on the contact form.
3. **Nonce-based CSP**: replace `'unsafe-inline'` scripts with per-request nonces via
   `proxy.ts`. The trade-off is that pages render dynamically; worth it once the site handles anything sensitive.
4. **Dependabot/Renovate** plus `npm audit` in CI, and secret scanning with push
   protection on the GitHub repo (it would have blocked the leaked keys).
5. **Email auth**: SPF, DKIM and DMARC on your sending domain so enquiries don't land in spam.

## Ideas beyond the brief

- **Real case studies.** The five template projects (Ledgerline, Cadence, Northwind
  Studio, Pulse, Atlas Freight) have been removed; The Relevant Woman is the only one
  left. Add real projects to `content/entries.ts`, and check that its metrics
  (+240% sign-ups, 1,800 matches, 4.9★) are your real numbers. A recruiter who
  checks one invented claim stops trusting the rest.
- **Bridge the two lenses with case studies that use both**: "I designed the Omaplex
  internship flyer *and* built the registration site behind its QR code." That
  combination is your differentiator; almost nobody else can show it.
- **Design-to-code proof**: for one identity, show the logo → design tokens → a live
  component, all on one page.
- **Live "now" strip**: what you're building or reading, from a JSON file or GitHub activity.
- **Downloadable CV and brand deck** as generated PDFs (one source of truth, `content/`).
- **Testimonials** from Omaplex / O.M. Atoyebi SAN & Partners. Named legal clients carry real weight.
- **Pricing anchors** ("logo packages from ₦…", "sites from ₦…") filter out mismatched leads before the first call.
- **Pick one domain and one email.** The old sites used both oluwafemi.dev/hello@oluwafemi.dev and
  femibuilds.dev/olaroye@gmail.com. This build uses femibuilds.dev and the Gmail address; a
  hello@femibuilds.dev address looks more established and keeps your personal inbox off scraper lists.
- **Phone numbers**: published as before; consider showing only the WhatsApp link to cut scraper spam.

## Deploy (Vercel)

Import the repo, set the env vars from `.env.example` (all optional), and deploy.
Run `supabase/engagement.sql` before setting the Supabase vars.
