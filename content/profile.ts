// Shared by the about page and the CV, so the two never disagree.
export const skills = [
  { h: 'Engineering', d: 'TypeScript, React, Next.js, Node, PostgreSQL, APIs' },
  { h: 'AI', d: 'Prompt engineering, LLM features, structured output, evaluation' },
  { h: 'Design', d: 'Brand identity, UX, type, motion, print, photo retouching' },
  { h: 'Tools', d: 'Figma, Photoshop, Illustrator, Premiere Pro, Affinity, Canva' },
];

export const lede =
  'I am a software engineer who ships, and a graphic designer who designs. I take products from a blank file to something live, fast and well made, owning the engineering and the look.';

// "About me" on the about page. A section with no paragraphs, or a list with no
// items, is simply not shown, so fill these in as you go.
export const story: { h: string; p: string[] }[] = [
  {
    h: 'Who I am',
    p: [
      'I’m Solomon Olagoroye Oluwafemi, Femi to most people, based in Abuja, Nigeria. I studied Software Engineering at Miva Open University (B.Sc., 2026), and I work at the point where engineering and design meet: I build the product and I design the brand it carries, so nothing gets lost between the two.',
    ],
  },
  {
    h: 'What I do',
    p: [
      'I’m a web and software developer with The Relevant Woman’s IT and media team, building their platform in React and Next.js. From February 2024 to September 2026 I was at Omaplex Law Firm (O.M. Atoyebi SAN & Partners), promoted from IT Officer to Information Technology Manager, where I rebuilt the firm’s website, built its certificate portal and led the IT department.',
      'Alongside that I build my own products, like Softool, which runs 28 file tools entirely in the browser, and I design identities, campaigns and print for law firms, consultancies and consumer brands.',
    ],
  },
  { h: 'On the side', p: [] },
  {
    h: 'For fun',
    p: ['I create animations, and I keep up with whatever is new in tech, trying new tools as soon as they land.'],
  },
  {
    h: 'What I’m learning',
    p: ['Motion design, so the brands and interfaces I make can move as well as they look.'],
  },
  {
    h: 'What drives me',
    p: [
      'I want to be the very best in my field, and I’ll use every tool and every lesson that can shape me to get there.',
    ],
  },
  {
    h: 'Where I’m heading',
    p: ['In a few years I want my own startup up and running.'],
  },
];

// Books I keep coming back to. Shown only once the list has entries.
export const books: { title: string; author: string; note?: string; quote?: string }[] = [
  { title: 'The 48 Laws of Power', author: 'Robert Greene' },
  { title: 'The Lean Startup', author: 'Eric Ries' },
  {
    title: 'Zero to One',
    author: 'Peter Thiel',
    quote: 'Only one thing can allow a business to transcend the daily brute struggle for survival: monopoly profits.',
    note: 'As a software engineer, if you build something anyone can copy, competition drives your margins and your time to zero. Build something uniquely valuable that no one can easily match, and you stop trading your own hands for survival: you gain the room and the capital to employ others and build on your own terms.',
  },
];

export const education = { degree: 'B.Sc. Software Engineering', school: 'Miva Open University, Abuja', year: '2026' };

export const certifications = [
  {
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google, on Coursera',
    date: 'March 2025',
    url: 'https://www.coursera.org/account/accomplishments/verify/HETQ7XD42LGA',
  },
  {
    title: 'Technical Support Fundamentals',
    issuer: 'Google, on Coursera',
    date: 'May 2024',
    url: 'https://www.coursera.org/account/accomplishments/verify/D8YETQGJ3V3K',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp, about 300 hours',
    date: 'November 2023',
    url: 'https://www.freecodecamp.org/certification/femiwebdev/responsive-web-design',
  },
];

// Day-to-day tools, by discipline.
export const tools = [
  {
    h: 'As an engineer',
    items: [
      'TypeScript and JavaScript',
      'React and Next.js',
      'Node.js',
      'PostgreSQL and Supabase',
      'Tailwind CSS',
      'WebAssembly',
      'Python and FastAPI',
      'Docker',
      'Git and GitHub',
      'Vercel and Cloudflare',
    ],
  },
  {
    h: 'As a designer',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro', 'Affinity', 'Canva'],
  },
];
