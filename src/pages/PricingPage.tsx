import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { PricingSection } from '../components/PricingCard';
import { ComparisonTable } from '../components/ComparisonTable';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export const PricingPage = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <PricingSection />
        <ComparisonTable />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};
