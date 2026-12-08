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
      'I’m Solomon Olagoroye Oluwafemi, Femi to most people, based in Abuja, Nigeria. I work at the point where engineering and design meet: I build the product and I design the brand it carries, so nothing gets lost between the two.',
    ],
  },
  {
    h: 'What I do',
    p: [
      'As an engineer I build web products end to end in TypeScript, React, Next.js and Node: privacy-first tools like Softool, which runs 28 file tools entirely in the browser; a mentorship and community platform for The Relevant Woman; and a secure certificate portal for the Omaplex Virtual Internship Programme.',
      'As a designer I make identities, campaigns and print for law firms, consultancies and consumer brands, including brand strategy and digital campaigns for O.M. Atoyebi SAN & Partners (Omaplex Law Firm).',
    ],
  },
  { h: 'On the side', p: [] },
  { h: 'For fun', p: [] },
  { h: 'What I’m learning', p: [] },
  { h: 'What drives me', p: [] },
  { h: 'Where I’m heading', p: [] },
];

// Books I keep coming back to. Shown only once the list has entries.
export const books: { title: string; author: string; note?: string }[] = [];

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
