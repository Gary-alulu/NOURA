import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import About from '@/components/sections/About';
import Hero from '@/components/sections/Hero';
import Pricing from '@/components/sections/Pricing';
import Services from '@/components/sections/Services';

export default function Home() {
  return (
    <div className="min-h-screen bg-cream-50">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
