import type { Metadata } from 'next';
import BuiltList from '@/components/BuiltList';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Engineering work',
  description: 'Web products built end to end by Femi Olagoroye: brand, interface, front end, API and data.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <section className="night page">
      <header className="page-head">
        <p className="kicker">Engineering</p>
        <h1 className="display-xxl">Things I built</h1>
        <p className="page-lede">
          Web products taken end to end: brand, interface, front end, API and data, by one person.
        </p>
      </header>

      <BuiltList />
    </section>
  );
}
