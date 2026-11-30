# femibuilds — Solomon Olagoroye Oluwafemi

One portfolio for both halves of the work, built as **night and day**. It merges
`OSO_Portfolio` (Next.js + Sanity + Supabase) and `graphicdznport` (a static
one-pager) into a single fast, static-first Next.js 16 site.

- **Night** is the engineering side, after leandropuca.it: black, bone type,
  Big Shoulders Display set tall and uppercase over Familjen Grotesk.
- **Day** is the design side, after d-a-d.gr: grey paper and ink, Velvetyne's
  Sporting Grotesque set tight over Manrope, with printer's crop marks on artwork.
- **One colour of light**: `#46F57B`, sampled from the LED strip under the sofa
  in the portrait. It appears only where something gives off light: the LED
  name sign, the glow lines, live and active states. On the home page the LED
  line is the horizon where night turns to day.
- The hero portrait (`public/me-night.webp`) is generated monochrome with only
  that green kept in colour; the About page shows the full-colour photo.

Fonts are all SIL Open Font License and self-hosted. Sporting Grotesque lives in
`app/fonts/sporting-grotesque/` with its licence (`OFL.txt`), downloaded from
Velvetyne's official repository (gitlab.com/velvetyne/Sporting-Grotesque).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run typecheck
npm run images       # re-generate /public/design + portrait/icons from assets/source
npm run images -- --portrait   # portrait, night portrait and icons only
```

No env file is needed to run. Copy `.env.example` to `.env.local` to switch on
the contact form (Resend) and the visit counter (Supabase).

## Map

```
app/
  (site)/            all pages share the nav and footer
    page.tsx         home: LED sign + night portrait, facts, built (night) → horizon → drew (day)
    work/            engineering case studies        (night)
    design/          gallery + lightbox + process    (day)
    about/           bio, services, FAQ, contact form (day)
    blog/            writing                          (day)
    speed/           Cloudflare speed test (night; widget styles in speed.css)
  fonts.ts           the four families; fonts/ holds Sporting Grotesque + OFL
  api/contact        hardened Resend relay
  api/views          visit counter (server-only Supabase key)
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.png
content/             site.ts (identity + contact), entries.ts (projects, posts), design.ts (gallery)
components/          LedName (dot-matrix sign), Nav, Footer, DesignGallery, ContactForm, SpeedTest, …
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
| Intro | Preloader mounted twice and replayed on every load, hiding the page | The LED name lights up once over the visible page; off for reduced motion |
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

- **Headers** (`next.config.ts`): deny-by-default CSP (`frame-ancestors 'none'`, `object-src 'none'`,
  `worker-src 'none'`, `frame-src 'none'`, `base-uri`/`form-action 'self'`, explicit `connect-src`),
  HSTS with preload, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, COOP, CORP `same-origin`,
  `Origin-Agent-Cluster`, a locked-down `Permissions-Policy`, `no-store` on every API response, and no `X-Powered-By`.
- **Contact API**: same-origin check plus Fetch Metadata (`Sec-Fetch-Site`), JSON only (415 otherwise),
  a streamed 12 KB body cap that stops reading early (413), object-only JSON, length limits, 5 messages
  per 10 minutes per IP, honeypot and time-to-submit traps (bots get a fake success), CR/LF stripped from
  anything that reaches an email header, and provider errors kept in server logs.
- **Optional bot check**: Cloudflare Turnstile. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and
  `TURNSTILE_SECRET_KEY` and the form shows a human check, the API verifies it, and the CSP opens
  only for Cloudflare's challenge origin. Off (and absent from the CSP) when unset.
- **Visit counter**: RLS on with no policies, anon access revoked, the RPC executable by `service_role`
  only, no public Supabase key at all, and POSTs are same-origin and rate-limited.
- **Rendering**: link hrefs in content are allowlisted (no `javascript:`), and JSON-LD escapes `<`.
- **Supply chain**: CI installs with `npm ci --ignore-scripts`, runs `npm audit`, and every GitHub
  Action is pinned to a full commit SHA. CodeQL (`security-extended`) scans every push and weekly.
  Dependabot opens grouped update PRs.
- **Disclosure**: `SECURITY.md` and `/.well-known/security.txt` tell researchers how to report issues.
- **Git**: `.gitignore` blocks every `.env*` file except the template; the repository has secret
  scanning with push protection, Dependabot alerts and security updates, private vulnerability
  reporting, and a protected `main` branch (no force pushes or deletion).

Next steps, in order of value:

1. **Two-factor authentication** on GitHub, Vercel and your domain registrar. Whoever controls
   those accounts controls the site; this matters more than anything in the code.
2. **Global rate limits**: the in-memory limiter applies per instance. Add a Vercel
   Firewall rule (for example 10 requests/min/IP on `/api/contact`) for a hard global limit,
   and switch on Turnstile (above).
3. **Nonce-based CSP**: replace `'unsafe-inline'` scripts with per-request nonces via
   `proxy.ts`. The trade-off is that pages render dynamically; worth it once the site handles anything sensitive.
4. **Email auth**: SPF, DKIM and DMARC on your sending domain so enquiries don't land in spam.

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
