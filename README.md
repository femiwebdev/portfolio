# femibuilds

The portfolio of Solomon Olagoroye Oluwafemi (Femi): software engineer and graphic designer, Abuja.

## The story

For a while I had two portfolios. One was a Next.js site for my engineering work; the other was a
one-page gallery for my graphic design. Each one told half the story, and the half that matters
most, that the same person can design a brand and then build the product it lives on, didn't
appear on either.

This site merges them. The idea came from a photo: me on a dark sofa with a strip of green LED light
underneath it. That light became the whole visual system. The site is built as **night and day**.

**Night is for code.** The engineering pages are black, set in tall, condensed Big Shoulders Display
over Familjen Grotesk. My name opens the site as an LED dot-matrix sign that lights up column by
column, in the exact green sampled from the photo (`#46F57B`). The portrait is shown in black and
white with only that LED left in colour.

**Day is for design.** The design pages are grey paper and ink, set in Velvetyne's Sporting Grotesque
over Manrope. Every piece of artwork sits inside printer's crop marks, the way it would on a proof.

On the home page you scroll from one to the other, and the LED line is the horizon where night
turns to day. Green only ever appears where something gives off light: the sign, the glow lines,
the cursor, and anything live or active.

The typographic direction draws on two sites I admire, Leandro Puca's and D.A.D.'s; the cursor that
grows into a "View" disc over projects is a nod to Leandro's.

## What's inside

- **Work**: case studies, including Softool, my in-browser PDF and image toolkit
- **Design**: a filterable gallery of identities, campaigns and collateral, with a lightbox
- **Writing**: notes on engineering and design
- **About**: services, FAQ and a contact form, plus WhatsApp for a quicker chat

Every page is generated ahead of time, so it loads fast and there's very little to attack. Each case
study and article gets its own share image, so a pasted link always shows a proper preview.

## Built with

Next.js 16 (App Router), React 19 and TypeScript, with plain CSS. Content lives in typed files in
`content/`, with no CMS. Email goes through Resend, and an optional visit counter uses a locked-down
Supabase table. All fonts are open source (SIL OFL) and self-hosted.

## Security

The site was built to give attackers very little to work with: a strict Content Security Policy and
security headers, a contact form that only accepts same-site JSON with size and rate limits and
bot traps (plus optional Cloudflare Turnstile), server-only secrets, and no third-party scripts
beyond Vercel Analytics. The repository runs CodeQL, secret scanning with push protection and
Dependabot. To report a problem, see [SECURITY.md](SECURITY.md).

## Running it locally

```bash
npm install
npm run dev
```

No configuration is needed to run it. To switch on the contact form and the visit counter, copy
`.env.example` to `.env.local` and fill it in (run `supabase/engagement.sql` first for the counter).

Contact details and social links are edited in one place: `content/site.ts`.

---

Made by [Femi Olagoroye](https://femibuilds.dev) ·
[X](https://x.com/Femibuilds_dev) · [LinkedIn](https://www.linkedin.com/in/solomon-olagoroye/) ·
[Instagram](https://www.instagram.com/femibuilds.dev)
