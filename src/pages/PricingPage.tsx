import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { PricingSection } from '../components/PricingCard';
import { ComparisonTable } from '../components/ComparisonTable';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export const PricingPage = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#030712]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Gradient Faded Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800/80 to-transparent"></div>
        
        <PricingSection />
        
        {/* Gradient Faded Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800/80 to-transparent"></div>
        
        <ComparisonTable />
        
        {/* Gradient Faded Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800/80 to-transparent"></div>
        
        <FAQ />
        
        {/* Gradient Faded Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800/80 to-transparent"></div>
        
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};
