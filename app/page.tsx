import { About } from '@/components/About';
import { Audience } from '@/components/Audience';
import { Challenges } from '@/components/Challenges';
import { Differentials } from '@/components/Differentials';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Method } from '@/components/Method';
import { Navbar } from '@/components/Navbar';
import { Services } from '@/components/Services';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Challenges />
        <Services />
        <Method />
        <Differentials />
        <Audience />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
