import { designWork } from '@/content/design';
import { dayCard, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Graphic design by Femi Olagoroye';

export default function Image() {
  return dayCard({
    kicker: 'Graphic design',
    title: 'Identities, campaigns and print that hold up.',
    foot: `${designWork.length} pieces for law firms, consultancies and brands`,
  });
}
