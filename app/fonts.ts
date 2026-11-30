import { Big_Shoulders, Familjen_Grotesk, Manrope } from 'next/font/google';
import localFont from 'next/font/local';

// Two type systems, one per light condition. All four families are SIL OFL
// and self-hosted at build time: no request leaves the site for fonts.

// Night (engineering): tall condensed display + a warm grotesk for reading.
// Google now ships Big Shoulders Display as the opsz=72 end of one variable
// family; globals.css pins 'opsz' 72 so every size uses the Display cut.
export const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['opsz'],
  adjustFontFallback: false,
  fallback: ['Impact', 'Arial Narrow', 'sans-serif'],
  display: 'swap',
  variable: '--font-display',
});

export const familjen = Familjen_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-text',
});

// Day (design): Velvetyne's Sporting Grotesque for headings, Manrope for prose.
export const sporting = localFont({
  src: [
    { path: './fonts/sporting-grotesque/SportingGrotesque-Regular.otf', weight: '400', style: 'normal' },
    { path: './fonts/sporting-grotesque/SportingGrotesque-Bold.otf', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-paper',
  fallback: ['Manrope', 'system-ui', 'sans-serif'],
});

export const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-prose',
});

export const fontVars = [bigShoulders, familjen, sporting, manrope].map((f) => f.variable).join(' ');
