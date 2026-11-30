import Link from 'next/link';
import MotionProvider from '@/components/MotionProvider';

export default function NotFound() {
  return (
    <MotionProvider>
      <div className="bg-glow" aria-hidden="true" />
      <main className="nf stage">
        <h1 className="nf-num">
          <span aria-hidden="true" className="layer ghost a">
            404
          </span>
          <span aria-hidden="true" className="layer ghost b">
            404
          </span>
          <span className="layer base">404</span>
        </h1>
        <p className="nf-lede">This page doesn&apos;t exist. Hover the numbers to pull them back into line.</p>
        <Link href="/" className="btn-solid">
          Go to the homepage
        </Link>
      </main>
    </MotionProvider>
  );
}
