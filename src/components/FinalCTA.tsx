import { motion } from 'framer-motion';

export const FinalCTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 blue-grid opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-0"></div>
      
      <div className="relative z-10 container-layout text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto bg-surface/40 backdrop-blur-xl border border-brand-blue/20 p-12 md:p-20 rounded-2xl shadow-2xl relative overflow-hidden"
        >
          {/* Subtle glow effect behind text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-brand-blue/20 blur-[100px] rounded-full z-0 pointer-events-none"></div>

          <div className="relative z-10">
            <h2 className="font-[Geist] text-4xl md:text-5xl lg:text-6xl font-semibold text-text-primary mb-6 tracking-tight leading-[1.1]">
              Protect every pull request. <br className="hidden md:block" /> Merge with confidence.
            </h2>
            <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
              Start using Argus today and bring intelligence to every review.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-brand-blue text-white px-10 py-4 rounded-xl font-semibold hover:bg-brand-blue-hover transition-all text-base shadow-lg pro-glow cursor-pointer active:scale-95"
              >
                Start Free Trial
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-background border border-border text-text-primary px-10 py-4 rounded-xl font-semibold hover:bg-brand-blue-slate/50 transition-all text-base cursor-pointer active:scale-95"
              >  Book Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
