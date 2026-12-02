import type { DesignPiece, DesignCategory } from './types';

// Images come from assets/source/work via `npm run images`.
export const categories: { key: DesignCategory; label: string }[] = [
  { key: 'identity', label: 'Brand identity' },
  { key: 'campaigns', label: 'Campaigns & social' },
  { key: 'collateral', label: 'Collateral & art direction' },
];

const d = (p: Omit<DesignPiece, 'src'> & { file: string }): DesignPiece => {
  const { file, ...rest } = p;
  return { ...rest, src: `/design/${file}.webp` };
};

export const designWork: DesignPiece[] = [
  // identity
  d({
    slug: 'eclat', file: 'eclat', width: 1109, height: 258, category: 'identity', contain: true,
    client: 'Eclat Human Resources', title: 'Consulting logotype',
    note: 'A monogram of joined figures behind a classical logotype — corporate, legible at signage and favicon size.',
    alt: 'Eclat Human Resources logo: a monogram of joined figures beside a serif wordmark',
  }),
  d({
    slug: 'titans-chamber', file: 'chamber-logo', width: 1551, height: 1572, category: 'identity', contain: true,
    client: 'Titans Chamber', title: 'Chamber emblem',
    note: 'Scale, nib and laurel struck as a gold medallion, with the chamber’s Latin motto set on the rim.',
    alt: 'Titans Chamber gold medallion emblem with scales, pen nib and laurel',
  }),
  d({
    slug: 'spa-de-luxe-logo', file: 'spalogo', width: 460, height: 301, category: 'identity', contain: true,
    client: 'Spa De Luxe', title: 'Wellness identity',
    note: 'Script wordmark with a petal mark, built to survive single-colour printing on garments and packaging.',
    alt: 'Spa De Luxe script wordmark with a petal mark',
  }),
  d({
    slug: 'freds', file: 'fred', width: 470, height: 169, category: 'identity', contain: true, dark: true,
    client: 'Fred’s Manicure & Pedicure', title: 'Salon logotype',
    note: 'A hand-drawn script paired with a nail-arc device — reversed white for dark salon signage.',
    alt: 'Fred’s Manicure and Pedicure logotype in white script on black',
  }),
  d({
    slug: 'omaplex-monogram', file: 'hd-logo-white', width: 1501, height: 1322, category: 'identity', contain: true, dark: true,
    client: 'Omaplex Law Firm', title: 'Monogram application',
    note: 'The firm’s O–J monogram prepared as a clear-space asset for stationery, decks and social avatars.',
    alt: 'Omaplex Law Firm O–J monogram',
  }),
  d({
    slug: 'stacked-engineer', file: 'stackedengineer-logo-wm', width: 1800, height: 652, category: 'identity', contain: true,
    client: 'Stacked Engineer', title: 'Wordmark',
    note: 'A stacked-block mark and wordmark for an engineering education brand, sized for promo and social use.',
    alt: 'Stacked Engineer logo with stacked blocks beside the wordmark',
  }),
  d({
    slug: 'self-portrait', file: 'play', width: 1080, height: 1350, category: 'identity',
    client: 'femibuilds', title: 'Illustrated self-portrait',
    note: 'Vector character work in a halftone comic register — the studio’s own brand avatar.',
    alt: 'Illustrated halftone comic-style self-portrait of the designer',
  }),

  // campaigns
  d({
    slug: 'democracy-day', file: 'june12', width: 1080, height: 1350, category: 'campaigns',
    client: 'Omaplex Law Firm', title: 'Democracy Day',
    note: 'Illustrated portraits of Nigeria’s democratic figures held inside a map outline — the firm’s highest-reach post of the year.',
    alt: 'Democracy Day graphic with illustrated portraits inside an outline of Nigeria',
  }),
  d({
    slug: 'ovip-2026', file: 'ovip', width: 1080, height: 1350, category: 'campaigns',
    client: 'Omaplex Law Firm', title: 'Virtual Internship 2026',
    note: 'Recruitment flyer with a lanyard motif, chip-listed practice areas and a scannable registration code.',
    alt: 'Omaplex Virtual Internship 2026 recruitment flyer with a lanyard motif',
  }),
  d({
    slug: 'ovip-2025', file: 'omdlaw', width: 1349, height: 1685, category: 'campaigns',
    client: 'Omaplex Law Firm', title: 'Virtual Internship 2025',
    note: 'The 2025 edition, reworked around a stationery still-life so the seven practice areas stay scannable.',
    alt: 'Omaplex Virtual Internship 2025 flyer built around a stationery still-life',
  }),
  d({
    slug: 'birthday-series', file: 'birthday', width: 1800, height: 1800, category: 'campaigns',
    client: 'Omaplex Law Firm', title: 'Team celebration series',
    note: 'A repeatable people template: cut-out portrait, highlighted name plates, torn-paper base — one file, any team member.',
    alt: 'Team birthday graphic with a cut-out portrait and torn-paper base',
  }),
  d({
    slug: 'monday-insights', file: 'insight', width: 1080, height: 1350, category: 'campaigns',
    client: 'Stacked Engineer', title: 'Monday Insights',
    note: 'A weekly thought-leadership slot dressed as a desk photograph, so advice reads as a handwritten note.',
    alt: 'Monday Insights social graphic styled as a note on a desk',
  }),
  d({
    slug: 'never-forget', file: 'june122', width: 1080, height: 1350, category: 'campaigns',
    client: 'femibuilds', title: 'Never forget',
    note: 'The quieter treatment of the same brief: one subject, ghosted archive behind, all the weight in the type.',
    alt: 'Minimal Democracy Day poster with one portrait over a ghosted archive photo',
  }),
  d({
    slug: 'girls-night', file: 'girls-night', width: 1080, height: 1350, category: 'campaigns',
    client: 'Event, Abuja', title: 'Girls Night',
    note: 'Nightlife poster: oversized display type interlocked with a cut-out subject, line-up set tabular at the base.',
    alt: 'Girls Night event poster with oversized type wrapped around a cut-out subject',
  }),
  d({
    slug: 'web-n-graphic', file: 'graphic-design-post', width: 1080, height: 1350, category: 'campaigns',
    client: 'femibuilds', title: 'Web ’n’ Graphic offer',
    note: 'A studio acquisition campaign — grid ground, two-colour display lockup, scarcity panel and a single call to action.',
    alt: 'Web and graphic design offer poster on a grid background',
  }),
  d({
    slug: 'hire-a-designer', file: 'marketing', width: 1080, height: 1350, category: 'campaigns',
    client: 'femibuilds', title: 'Hire a graphic designer',
    note: 'Illustrated studio scene framed by toolbars, with previous work shown on screen as social proof.',
    alt: 'Hire a graphic designer poster with an illustrated studio scene',
  }),
  d({
    slug: 'lets-do-something', file: 'bring-work', width: 1080, height: 1350, category: 'campaigns',
    client: 'femibuilds', title: 'Let’s do something',
    note: 'Conversational introduction post — highlighted phrases carry the voice, the portrait carries the humour.',
    alt: 'Designer introduction poster with highlighted phrases and a portrait',
  }),

  // collateral
  d({
    slug: 'spa-tote', file: 'branding', width: 1368, height: 1800, category: 'collateral',
    client: 'Spa De Luxe', title: 'Tote bag',
    note: 'Retail carrier in the warm colourway, with the mark placed for legibility while the bag is carried.',
    alt: 'Spa De Luxe branded tote bag mockup',
  }),
  d({
    slug: 'spa-uniform', file: 'spa-branding', width: 1280, height: 960, category: 'collateral',
    client: 'Spa De Luxe', title: 'Staff uniform',
    note: 'Embroidery-ready lockup at chest scale, checked for stitch weight on the fine script strokes.',
    alt: 'Spa De Luxe staff t-shirt with the logo at chest',
  }),
  d({
    slug: 'spa-mug', file: 'spamug', width: 1800, height: 1350, category: 'collateral',
    client: 'Spa De Luxe', title: 'Ceramic mug',
    note: 'The reversed variant proved on a dark body — the third of three surfaces the identity had to survive.',
    alt: 'Dark ceramic mug with the reversed Spa De Luxe logo',
  }),
  d({
    slug: 'slice-effect', file: 'slice-effect', width: 1192, height: 1800, category: 'collateral',
    client: 'Studio study', title: 'Slice effect',
    note: 'Photo manipulation exercise — displaced planes, primary-coloured cut faces, one honest ground shadow.',
    alt: 'Portrait photo sliced into displaced planes with coloured cut faces',
  }),
  d({
    slug: 'double-exposure', file: 'unnamed', width: 702, height: 395, category: 'collateral',
    client: 'Studio study', title: 'Double exposure',
    note: 'Composite retouching: a travel scene blended into hair and gradient, used as campaign key art.',
    alt: 'Double exposure portrait blending a travel scene into the silhouette',
  }),
];

// `url` turns the name into a link to the client's own site.
export const clients: { name: string; url?: string }[] = [
  { name: 'Omaplex Law Firm', url: 'https://omaplex.com.ng' },
  { name: 'O.M. Atoyebi SAN & Partners' },
  { name: 'Eclat Human Resources', url: 'https://eclathrconsulting.com.ng' },
  { name: 'Titans Chamber' },
  { name: 'Milestone Chamber' },
  { name: 'Law Central' },
  { name: 'Spa De Luxe' },
  { name: 'Stacked Engineer' },
  { name: 'Fred’s Manicure & Pedicure' },
];

// "The commercial thinking behind the brand work": what each client needed, what
// was decided, and where it ended up. `pieces` are designWork slugs shown as plates.
export const brandCases: {
  client: string;
  url?: string;
  pieces: string[];
  opportunity: string;
  decisions: string;
  practice: string;
}[] = [
  {
    client: 'Omaplex Law Firm',
    url: 'https://omaplex.com.ng',
    pieces: ['democracy-day', 'ovip-2026'],
    opportunity:
      'Be the firm people remember between cases: visible on the days the country is talking, and the first choice for law students looking for experience.',
    decisions:
      'One house style for every post, a monogram that works as an avatar, and reusable templates so the team can publish without waiting on a designer.',
    practice:
      'National-day campaigns, two editions of the virtual internship drive, a team celebration series and the monogram across stationery and social.',
  },
  {
    client: 'Eclat Human Resources',
    url: 'https://eclathrconsulting.com.ng',
    pieces: ['eclat'],
    opportunity:
      'Look like a consultancy a board would trust with its people, in a market where HR firms are hard to tell apart.',
    decisions:
      'A monogram of joined figures for the idea of people working together, set beside a classical logotype that reads as established rather than trendy.',
    practice:
      'A logotype built to hold up at signage size and as a favicon, ready for the firm’s site, documents and office.',
  },
  {
    client: 'Spa De Luxe',
    pieces: ['spa-tote', 'spa-mug'],
    opportunity:
      'Make the spa feel premium from the moment a client sees the logo, and turn the things clients carry home into advertising.',
    decisions:
      'A script wordmark with a petal mark, drawn to survive single-colour printing, embroidery and a reversed version for dark surfaces.',
    practice:
      'The identity on a retail tote, staff uniforms and ceramic mugs: three surfaces, each checked before anything was printed.',
  },
];
