import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-background">
      {/* Subtle radial gradient background typical of Linear/CodeRabbit */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-surface)_0%,_var(--color-background)_60%)] opacity-60 pointer-events-none"></div>
      
      {/* CodeRabbit faint grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_100%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="container-layout relative z-10 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-[Geist] text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-text-primary mb-6 max-w-4xl mx-auto leading-[1.1]"
        >
          All plans include a 14-day free trial
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl text-text-primary/90 font-medium tracking-tight max-w-2xl mx-auto"
        >
          No credit card required
        </motion.p>
      </div>
    </section>
  );
};
