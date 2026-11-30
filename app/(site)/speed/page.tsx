import type { Metadata } from 'next';
import KineticHeadline from '@/components/KineticHeadline';
import SpeedTest from '@/components/SpeedTest';
import Doors from '@/components/Doors';

export const metadata: Metadata = {
  title: 'Speed test',
  description:
    'A Cloudflare-powered read of your connection: latency, download and upload, in the same kinetic numerals as the loader.',
  alternates: { canonical: '/speed' },
};

export default function SpeedPage() {
  return (
    <>
      <section className="speed-stage">
        <p className="eyebrow">tools · network</p>
        <KineticHeadline variant="speed">Speed test</KineticHeadline>
        <p className="speed-intro">
          A quick read of your connection using Cloudflare&apos;s speedtest engine.
          The numbers reflect your connection to Cloudflare&apos;s edge network,
          not a simulated animation.
        </p>
        <SpeedTest />
      </section>
      <Doors />
    </>
  );
}
