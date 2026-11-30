import { dayCard, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Writing by Femi Olagoroye';

export default function Image() {
  return dayCard({ kicker: 'Writing', title: 'Notes on craft', foot: 'Engineering, design and the space between' });
}
