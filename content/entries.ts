import type { Project, Post } from './types';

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
      'product screen — mentee dashboard',
      'product screen — match flow',
      'product screen — cohort analytics',
    ],
    metrics: [
      { v: '+240%', l: 'mentorship sign-ups in 3 months' },
      { v: '1,800', l: 'mentees matched automatically' },
      { v: '-90%', l: 'admin time vs spreadsheets' },
      { v: '4.9★', l: 'average programme rating' },
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind', 'Vercel'],
  },
  {
    slug: 'ledgerline',
    n: '02',
    title: 'Ledgerline',
    role: 'Front-end lead',
    result: '-70% reconcile time',
    year: '2024',
    scope: 'Web app · design system',
    summary:
      'A reconciliation tool for finance teams that turns a multi-day spreadsheet ritual into a few guided minutes.',
    stack: ['TypeScript', 'React', 'Tailwind', 'Vercel'],
  },
  {
    slug: 'cadence',
    n: '03',
    title: 'Cadence',
    role: 'Product + build',
    result: '4.8★ · 50k installs',
    year: '2024',
    scope: 'Mobile-first web · product',
    summary: 'A habit-pacing app that nudges instead of nags. Shipped to fifty thousand installs.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'northwind-studio',
    n: '04',
    title: 'Northwind Studio',
    role: 'Design + dev',
    result: 'Awwwards honourable',
    year: '2023',
    scope: 'Marketing site · brand',
    summary: 'A studio site built around motion and restraint. Picked up an Awwwards honourable mention.',
    stack: ['TypeScript', 'Next.js', 'GSAP', 'Vercel'],
  },
  {
    slug: 'pulse',
    n: '05',
    title: 'Pulse',
    role: 'Full-stack',
    result: 'sub-100ms queries',
    year: '2023',
    scope: 'Dashboard · data',
    summary: 'A live analytics dashboard tuned for sub-100ms queries across millions of rows.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Prisma'],
  },
  {
    slug: 'atlas-freight',
    n: '06',
    title: 'Atlas Freight',
    role: 'Front-end',
    result: '1.2k fleets onboarded',
    year: '2022',
    scope: 'Web app · logistics',
    summary: 'A fleet-onboarding flow that took twelve hundred operators from sign-up to live tracking.',
    stack: ['TypeScript', 'React', 'Tailwind'],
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
