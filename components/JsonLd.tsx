import { site } from '@/content/site';

export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: site.name,
        alternateName: ['Femi Olagoroye', 'Olagoroye S. Oluwafemi', 'femibuilds'],
        url: site.url,
        image: `${site.url}/me.webp`,
        jobTitle: ['Software Engineer', 'Graphic Designer'],
        telephone: '+2349011799403',
        email: `mailto:${site.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
        sameAs: site.socials.map((s) => s.href),
        knowsAbout: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Prompt engineering', 'Brand identity', 'Graphic design', 'Typography'],
      },
      { '@type': 'WebSite', '@id': `${site.url}/#site`, url: site.url, name: site.name, publisher: { '@id': `${site.url}/#person` } },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // escape < so no value can close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
