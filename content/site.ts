// Contact details used everywhere: pages, metadata, sitemap, structured data.
export const site = {
  name: 'Solomon Olagoroye Oluwafemi',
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
  // pre-typed first message for the WhatsApp chatbot
  whatsapp: `https://wa.me/2349011799403?text=${encodeURIComponent(
    "Hi Femi, I found you through your portfolio and I'd like to talk about a project.",
  )}`,
  socials: [
    { label: 'GitHub', href: 'https://github.com/femiwebdev', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/solomon-olagoroye/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/Femibuilds_dev', icon: 'x' },
    { label: 'Instagram', href: 'https://www.instagram.com/femibuilds.dev', icon: 'instagram' },
  ],
  xHandle: '@Femibuilds_dev',
} as const;

// Top navigation, also listed in the footer menu (which leaves out `footer: false` items).
export const navLinks = [
  { href: '/work', label: 'Code' },
  { href: '/design', label: 'Design' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Writing', footer: false },
];
