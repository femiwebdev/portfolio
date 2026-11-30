// One place for identity + contact details. The two old sites disagreed
// (oluwafemi.dev vs femibuilds.dev, two different emails) — edit here and every
// page, the metadata, sitemap and structured data follow.
export const site = {
  name: 'Solomon Olagoroye Oluwafemi',
  shortName: 'Olagoroye',
  brand: 'femibuilds',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://femibuilds.dev').replace(/\/$/, ''),
  title: 'Solomon Olagoroye Oluwafemi — software engineer & graphic designer',
  description:
    'I build fast, considered web products and design the brands they carry: identities, campaigns and print, engineered and drawn by the same pair of hands.',
  location: 'Abuja, Nigeria',
  email: 'olaroye@gmail.com',
  phones: [
    { display: '0901 179 9403', tel: '+2349011799403' },
    { display: '0903 364 2744', tel: '+2349033642744' },
  ],
  whatsapp: 'https://wa.me/2349011799403',
  socials: [
    { label: 'GitHub', href: 'https://github.com/femiwebdev' },
    { label: 'Instagram', href: 'https://instagram.com/femibuilds.dev' },
  ],
} as const;
