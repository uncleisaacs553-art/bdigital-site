import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { WhyMe } from '../components/WhyMe';
import { Process } from '../components/Process';
import { Pricing } from '../components/Pricing';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { WhatsAppFab } from '../components/WhatsAppFab';

export function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyMe />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
