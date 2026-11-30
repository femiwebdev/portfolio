import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { robotoFlex, publicSans, jetbrainsMono, cormorant, lora } from './fonts';
import { site } from '@/content/site';
import JsonLd from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: 'en_NG',
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#07090a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [robotoFlex, publicSans, jetbrainsMono, cormorant, lora].map((f) => f.variable).join(' ');
  return (
    // suppressHydrationWarning: extensions (Grammarly etc.) inject attributes on
    // <html>/<body> before hydration; this only silences those two elements.
    <html lang="en" className={fonts} suppressHydrationWarning>
      <body data-shell="dark" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <JsonLd />
        <Analytics />
      </body>
    </html>
  );
}
