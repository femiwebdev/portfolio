import type { Project, Screen } from './types';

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
    result: '1,300+ community members',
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
    // Figures as published on drelevantwoman.com (checked Dec 2026): home page counters,
    // the about page, and the Academy course listing. Update them when the site does.
    metrics: [
      { v: '1,300+', l: 'community members' },
      { v: '855+', l: 'women empowered' },
      { v: '90+', l: 'team members' },
      { v: '4.9★', l: 'Academy rating, from 240 reviews' },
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


export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
