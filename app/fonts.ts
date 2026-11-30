import { Roboto_Flex, Public_Sans, JetBrains_Mono, Cormorant_Garamond, Lora } from 'next/font/google';

// Engineering lens: the kinetic display face (weight/width/slant animate).
export const robotoFlex = Roboto_Flex({
  subsets: ['latin'],
  axes: ['slnt', 'wdth', 'opsz'],
  display: 'swap',
  variable: '--font-roboto-flex',
});

export const publicSans = Public_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-public-sans',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-jetbrains',
});

// Design lens: the editorial pair from the old graphic design site.
export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

export const lora = Lora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lora',
});
