import { motion } from 'framer-motion';

export const Navbar = () => {
  return (
    <nav className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-border">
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
          <button className="text-text-secondary font-medium hover:text-text-primary transition-colors duration-200 active:scale-95">
            Login
          </button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-indigo-accent text-white px-4 py-2 rounded-none font-semibold hover:bg-indigo-accent/90 transition-all text-sm shadow-[0_1px_2px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]"
          >
            Start Free Trial
          </motion.button>
        </div>
      </div>
    </nav>
  );
};
