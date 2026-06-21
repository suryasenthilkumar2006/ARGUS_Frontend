import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Navbar = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="w-full sticky top-0 z-50">
      {/* CodeRabbit-style banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-brand-blue text-white overflow-hidden text-xs md:text-sm font-medium relative flex items-center justify-center py-2.5 px-8"
          >
            <div className="flex items-center gap-3">
              <span>Argus is now in the Claude Marketplace!</span>
              <a 
                href="#" 
                className="bg-white text-[#09090B] font-semibold px-2.5 py-1 rounded transition-colors hover:bg-neutral-100 flex items-center gap-1.5"
              >
                Learn more <span className="text-[10px]">▶</span>
              </a>
            </div>
            <button 
              onClick={() => setShowBanner(false)}
              className="absolute right-4 p-1 transition-colors hover:text-white/80 cursor-pointer"
              aria-label="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="bg-surface/80 backdrop-blur-md border-b border-border">
        <div className="flex justify-between items-center w-full container-layout h-16">
          <div className="flex items-center gap-8">
            <span className="font-[Geist] text-2xl font-bold tracking-tight text-on-surface">
              ARGUS
            </span>
            <div className="hidden md:flex gap-6">
              <a
                className="text-text-secondary font-medium hover:text-text-primary transition-colors duration-200"
                href="#"
              >
                Product
              </a>
              <a
                className="text-text-primary font-semibold hover:text-text-primary transition-colors duration-200"
                href="#"
              >
                Pricing
              </a>
              <a
                className="text-text-secondary font-medium hover:text-text-primary transition-colors duration-200"
                href="#"
              >
                Resources
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-text-secondary font-medium hover:text-brand-blue-light transition-colors duration-200 active:scale-95 cursor-pointer">
              Login
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-blue text-white px-5 py-2 rounded-xl font-semibold hover:bg-brand-blue-hover transition-all text-sm shadow-[0_1px_2px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] cursor-pointer"
            >
              Get a free trial
            </motion.button>
          </div>
        </div>
      </nav>
    </div>
  );
};
