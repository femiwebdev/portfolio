import type { Project, Post, Screen } from './types';

// Screenshots come from `npm run screens` + `npm run images -- --screens`.
const desk = (file: string, alt: string): Screen => ({ src: `/work/${file}.webp`, alt, width: 1440, height: 900 });
const phone = (file: string, alt: string): Screen => ({
  src: `/work/${file}.webp`,
  alt,
  width: 780,
  height: 1688,
  phone: true,
});

export const projects: Project[] = [
  {
    slug: 'the-relevant-woman',
    n: '01',
    title: 'The Relevant Woman',
    role: 'Design + full-stack',
    result: '+240% sign-ups',
    year: '2025',
    scope: 'Brand · web app · mentorship engine',
    eyebrow: 'case study · non-profit platform',
    summary:
      'A platform for a non-profit empowering young women through mentorship, leadership training, community and networking.',
    problem:
      'Mentorship happened over scattered spreadsheets and WhatsApp groups. Sign-ups stalled, matches were manual, and no one could see whether the programme actually worked.',
    contribution:
      'Sole engineer and designer. I owned brand, UX, the React front-end, the Node API, and a matching engine that pairs mentees to mentors by goals and availability.',
    screens: [
      desk(
        'trw-home',
        'The Relevant Woman home page: “Empowering the Next Generation of Influential Women” over a photo strip',
      ),
      desk('trw-community', 'Community section with a group photo and counters for years, members and team'),
      desk('trw-gallery', '“Exploring the Boundaries of Imagination” photo gallery of members at events'),
      desk('trw-events', 'Featured events with the Relevant Woman Academy graduation ceremony card'),
      desk('trw-testimonials', '“Why Our Members Love Working With Us” testimonial carousel with star ratings'),
      desk('trw-team', '“The People Behind the Vision” team carousel with portraits of the founder and board'),
      phone('trw-mobile', 'The home page hero on a phone'),
    ],
    links: [{ label: 'Visit drelevantwoman.com', href: 'https://www.drelevantwoman.com/' }],
    metrics: [
      { v: '+240%', l: 'mentorship sign-ups in 3 months' },
      { v: '1,800', l: 'mentees matched automatically' },
      { v: '-90%', l: 'admin time vs spreadsheets' },
      { v: '4.9★', l: 'average programme rating' },
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind', 'Vercel'],
  },
  {
    slug: 'softool',
    n: '02',
    title: 'Softool',
    role: 'Product, design + engineering',
    result: '28 tools, files never uploaded',
    year: '2026',
    scope: 'PDF, image, video and developer tools · installable web app · free and commercial editions',
    eyebrow: 'case study · privacy-first file tools',
    summary:
      'Free, open-source PDF and image tools that run entirely in the browser: compress to an exact size, passport photos, merge, sign, protect and more. Files never leave the device.',
    problem:
      'Everyday file jobs, like shrinking a PDF under 200 KB for a portal or making a passport photo with a white background, usually mean uploading private documents to a stranger’s server, often behind ads and paywalls.',
    contribution:
      'I designed and built both editions. Lite is a static site of plain HTML, CSS, JavaScript and WebAssembly with no server code, so it can be hosted free and works offline once installed. Pro is the self-hosted, white-label edition with server tools; Lite is exported from it by script, so a browser-tool fix is made once. Every tool has its own SEO page plus landing pages for real searches, generated sitemaps and structured data, and browser libraries are pinned and verified against lockfile hashes.',
    metrics: [
      { v: '28', l: 'tools in the free Lite edition, all running in the browser' },
      { v: '31', l: 'tools in the self-hosted Pro edition' },
      { v: '0', l: 'lines of server code in the live Lite site' },
      { v: 'MIT', l: 'open-source licence for Lite; Pro is commercial' },
    ],
    stack: ['JavaScript', 'WebAssembly', 'pdf-lib', 'PDF.js', 'qpdf', 'ffmpeg.wasm', 'ONNX Runtime Web', 'Alpine.js', 'Tailwind', 'Python', 'FastAPI', 'Docker'],
    links: [{ label: 'Source code on GitHub', href: 'https://github.com/femiwebdev/softool' }],
  },
  {
    slug: 'omaplex-certificate-portal',
    n: '03',
    title: 'Omaplex Certificate Portal',
    role: 'Design + full-stack',
    result: 'Certificates by verified email',
    year: '2026',
    scope: 'Certificate lookup · email verification · admin',
    eyebrow: 'case study · law firm internship portal',
    summary:
      'A secure portal where interns of the Omaplex Virtual Internship Programme (OVIP 2026) find their record, confirm their identity by email and download their own certificate as a PDF.',
    problem:
      'Every intern in the programme needed a personalised certificate. Sending them out one by one is slow and error-prone, and a public download link would let anyone fetch anyone else’s certificate.',
    contribution:
      'I designed and built the portal in the firm’s house style. An intern enters any of their names and their registered email; the portal sends a one-time code to that address, and only after it is confirmed does it release that person’s PDF. Bot protection sits in front of the form, and an administrator area manages the records.',
    screens: [
      desk(
        'portal-home',
        'OVIP 2026 certificate portal: “Your dedication deserves to be recognised” beside the Retrieve your certificate form',
      ),
      desk(
        'portal-steps',
        'The certificate form with the three steps underneath: find your record, confirm your identity, download your PDF',
      ),
      phone('portal-mobile', 'The portal’s opening screen on a phone'),
      phone('portal-mobile-form', 'The certificate form on a phone, with the bot check and privacy note'),
    ],
    stack: ['Next.js', 'React', 'Email one-time codes', 'Cloudflare Turnstile', 'Vercel'],
    links: [{ label: 'Visit portal.omaplex.com.ng', href: 'https://portal.omaplex.com.ng/' }],
  },
];

export const posts: Post[] = [
  {
    slug: 'type-that-reacts-to-velocity',
    title: 'Type that reacts to velocity',
    date: '14 Jun 2026',
    publishedAt: '2026-06-14',
    read: '8 min',
    tag: 'Motion',
    intro:
      'For years, motion on the web meant moving boxes around. But the most expressive element on any page is usually just sitting still: the type.',
    body: [
      {
        kind: 'p',
        text: [
          'For years, motion on the web meant moving boxes around. But the most expressive element on any page is usually just sitting still: the type. With variable fonts, a single file carries a continuous range of weight, width and slant — which means letterforms can ',
          { em: 'respond' },
          ' rather than just animate between fixed states.',
        ],
      },
      { kind: 'h2', text: 'Reading scroll velocity' },
      {
        kind: 'p',
        text: [
          'The trick is to measure how fast the reader is moving, not just where they are. Sample ',
          { code: 'scrollTop' },
          ' each frame, take the delta, and decay it back toward zero. That single number drives everything — the font axes and the chromatic split.',
        ],
      },
      {
        kind: 'code',
        code: `let vel = 0, last = 0;
onScroll(e) {
  const d = Math.abs(e.target.scrollTop - last);
  last = e.target.scrollTop;
  vel = Math.max(vel, Math.min(1, d / 55));
}
// each frame: vel *= 0.9; setVar('--vel', vel);`,
      },
      {
        kind: 'p',
        text: [
          'From there it is pure CSS. The headline stacks three copies of itself — one mint, one coral, one bone — and offsets the colour channels by a distance proportional to velocity. Stop scrolling and they snap back into register.',
        ],
      },
      { kind: 'h2', text: 'Respecting the reader' },
      {
        kind: 'p',
        text: [
          'None of this should fight the content. Honour ',
          { code: 'prefers-reduced-motion' },
          ', settle the type to a crisp static state, and dial the whole effect down to nothing on long-form pages — like this one.',
        ],
      },
    ],
  },
  {
    slug: 'shipping-a-non-profit-platform-solo',
    title: 'Shipping a non-profit platform solo',
    date: '02 May 2026',
    publishedAt: '2026-05-02',
    read: '12 min',
    tag: 'Engineering',
    intro:
      'One person, brand to backend, in a fixed window. What that actually takes, and where the corners are safe to cut.',
    body: [
      {
        kind: 'p',
        text: [
          'Building a real platform alone is less about heroics and more about ruthless sequencing. The work that earns trust early is rarely the work that feels impressive.',
        ],
      },
      { kind: 'h2', text: 'Pick the spine first' },
      {
        kind: 'p',
        text: [
          'The matching engine was the only part that genuinely had to be custom. Everything around it — auth, content, the marketing surface — could lean on boring, well-understood tools so the novel part got the attention.',
        ],
      },
      { kind: 'h2', text: 'Demo every week' },
      {
        kind: 'p',
        text: [
          'A working build in the stakeholder’s hands every Friday kept scope honest. It is much harder to ask for a tenth feature when you can already see the first nine working.',
        ],
      },
    ],
  },
  {
    slug: 'variable-fonts-in-production',
    title: 'Variable fonts in production',
    date: '19 Apr 2026',
    publishedAt: '2026-04-19',
    read: '6 min',
    tag: 'CSS',
    intro: 'One file, a continuous design space, and a few gotchas around loading and fallbacks.',
    body: [
      {
        kind: 'p',
        text: [
          'A variable font trades a handful of static weights for one file that interpolates across whole axes. The payoff is expressive range; the cost is a little care around loading.',
        ],
      },
      { kind: 'h2', text: 'Self-host and subset' },
      {
        kind: 'p',
        text: [
          'Serve the font from your own origin, subset it to the characters you actually use, and preload it. The continuous axes are worthless if the first paint flashes a fallback.',
        ],
      },
    ],
  },
  {
    slug: 'why-i-stopped-reaching-for-component-libraries',
    title: 'Why I stopped reaching for component libraries',
    date: '08 Mar 2026',
    publishedAt: '2026-03-08',
    read: '9 min',
    tag: 'Opinion',
    intro: 'They get you to eighty percent fast, then quietly tax every custom thing after.',
    body: [
      {
        kind: 'p',
        text: [
          'Component libraries are a fantastic way to ship a competent product quickly. They are a frustrating way to ship a distinctive one.',
        ],
      },
      { kind: 'h2', text: 'The eighty-percent trap' },
      {
        kind: 'p',
        text: [
          'The first eighty percent flies. The last twenty — the parts that make a product feel like yours — is where you spend your time fighting defaults you did not choose.',
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const sortedPosts = () => [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
