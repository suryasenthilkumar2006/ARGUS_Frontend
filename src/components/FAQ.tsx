import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQ = () => {
  const faqs = [
    {
      question: "How does the 14-day trial work?",
      answer: "The Pro trial gives you full access to all organizational memory and learning features for 14 days. No credit card required to start. We'll notify you 3 days before it ends."
    },
    {
      question: "What is 'Organizational Memory'?",
      answer: "Argus analyzes your entire history of PRs, merged commits, and reviewer comments. It learns your team's specific coding standards and avoids flagging patterns that have been previously approved."
    },
    {
      question: "Can we self-host Argus?",
      answer: "Self-hosting is available for Enterprise customers. We support VPC deployments on AWS, GCP, and Azure with full air-gapped capabilities."
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-border/30">
      <div className="container-layout max-w-5xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-24">
        <div className="md:w-1/3 shrink-0">
          <h2 className="font-[Geist] text-4xl lg:text-5xl font-medium text-text-primary tracking-tight">
            FAQ
          </h2>
        </div>
        <div className="md:w-2/3 flex flex-col w-full">
          <div className="border-t border-border/40">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border/40">
      <button
        className="flex justify-between items-center w-full py-6 text-left group cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="text-text-primary text-[15px] sm:text-base font-medium pr-8 group-hover:text-brand-blue-light transition-colors">{question}</span>
        <span className="text-brand-blue-light text-2xl font-light flex-shrink-0 w-6 text-center">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-8">
              <div className="w-16 h-0.5 bg-brand-blue mb-5"></div>
              <div className="text-text-secondary text-sm leading-relaxed max-w-2xl">
                {answer}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
