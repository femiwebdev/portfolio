import { nightCard, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Engineering work by Femi Olagoroye';

export default function Image() {
  return nightCard({ kicker: 'Engineering', title: 'Things I built', foot: 'Web products taken end to end, by one person' });
}
