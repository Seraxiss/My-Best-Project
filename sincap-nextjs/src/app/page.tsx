import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Lifecycle from '@/components/Lifecycle';
import Types from '@/components/Types';
import Gallery from '@/components/Gallery';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Lifecycle />
        <Types />
        <Gallery />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
