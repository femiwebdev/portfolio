import MotionProvider from '@/components/MotionProvider';
import ShellTheme from '@/components/ShellTheme';
import Nav from '@/components/Nav';
import Dock from '@/components/Dock';
import Preloader from '@/components/Preloader';
import Footer from '@/components/Footer';
import ViewTransitions from '@/components/ViewTransitions';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <ShellTheme />
      <ViewTransitions />
      <div className="bg-glow" aria-hidden="true" />
      <div className="stage">
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </div>
      <Dock />
      <Preloader />
    </MotionProvider>
  );
}
