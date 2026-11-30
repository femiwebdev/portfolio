import Link from 'next/link';
import LedName from '@/components/LedName';

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <h1 className="nf-h">
        <LedName text="404" label="404, page not found" />
      </h1>
      <p className="nf-lede">Nothing is lit at this address. The page may have moved, or the link has a typo.</p>
      <Link href="/" className="btn">
        Go to the homepage
      </Link>
    </main>
  );
}
