import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Cursor from '@/components/Cursor';
import WhatsAppButton from '@/components/WhatsAppButton';
import Preloader from '@/components/Preloader';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Preloader />
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Cursor />
    </>
  );
}
