import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import SpeedTest from '@/components/SpeedTest';
import './speed.css';

export const metadata: Metadata = pageMeta({
  title: "Speed test",
  description:
    "Check your connection speed: a Cloudflare-powered read of latency, download and upload.",
  path: "/speed",
});

export default function SpeedPage() {
  return (
    <section className="night page speed-stage">
      <header className="page-head">
        <p className="kicker">Tools</p>
        <h1 className="display-xxl">Speed test</h1>
        <p className="page-lede">
          A quick read of your connection using Cloudflare&apos;s speed test engine. The numbers reflect your connection to
          Cloudflare&apos;s edge network, not a simulated animation.
        </p>
      </header>
      <div className="speed-scope">
        <SpeedTest />
      </div>
    </section>
  );
}
