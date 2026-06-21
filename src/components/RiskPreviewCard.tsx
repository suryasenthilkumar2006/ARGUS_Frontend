import { motion } from 'framer-motion';
import { GitCommitVertical, AlertTriangle } from 'lucide-react';

export const RiskPreviewCard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="max-w-4xl mx-auto"
    >
      <div className="glossy-card rounded-none overflow-hidden shadow-2xl relative">
        {/* GitHub-style header */}
        <div className="bg-[#18181B] px-6 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <GitCommitVertical className="w-5 h-5 text-text-secondary" />
            <span className="font-[Geist_Mono] text-sm text-text-primary">fix(auth): prevent token leakage</span>
            <span className="bg-[#27272A] px-2 py-0.5 rounded-none text-[11px] font-[Geist_Mono] text-text-secondary border border-border/50">
              #402
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="font-[Geist] text-[11px] uppercase font-semibold text-red-400 tracking-wider">
              Risk Detected
            </span>
          </div>
        </div>

        {/* Analysis Body */}
        <div className="p-8 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-4 flex flex-col items-center justify-center border-r border-border/50 pr-4">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  className="text-border"
                  cx="72"
                  cy="72"
                  fill="transparent"
                  r="66"
                  stroke="currentColor"
                  strokeWidth="8"
                />
                <motion.circle
                  className="text-indigo-accent"
                  cx="72"
                  cy="72"
                  fill="transparent"
                  r="66"
                  stroke="currentColor"
                  strokeDasharray="414.69"
                  strokeWidth="8"
                  initial={{ strokeDashoffset: 414.69 }}
                  animate={{ strokeDashoffset: 414.69 * (1 - 0.78) }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="text-center">
                <div className="text-5xl font-[Geist] font-semibold text-text-primary mb-1">
                  78
                </div>
                <div className="font-[Geist] text-[11px] font-semibold tracking-wider text-text-secondary uppercase">
                  Risk Score
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-3 gap-8 mb-10">
              <ScoreBar label="Security" score={82} colorClass="bg-emerald-500" delay={0.4} />
              <ScoreBar label="Logic" score={61} colorClass="bg-amber-500" delay={0.6} />
              <ScoreBar label="Maintainability" score={74} colorClass="bg-indigo-accent" delay={0.8} />
            </div>

            <div className="bg-indigo-accent/5 border border-indigo-accent/20 rounded-none p-5 flex items-start gap-4">
              <AlertTriangle className="w-5 h-5 text-indigo-accent mt-0.5 shrink-0" />
              <p className="text-sm leading-relaxed text-text-primary">
                <span className="font-semibold">Recommended Review Required:</span>{" "}
                <span className="text-text-secondary">
                  Potential race condition detected in token validation sequence.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ScoreBar = ({ label, score, colorClass, delay }: { label: string; score: number; colorClass: string; delay: number }) => (
  <div>
    <div className="font-[Geist] text-[11px] font-semibold tracking-wider text-text-secondary uppercase mb-2">
      {label}
    </div>
    <div className="text-2xl font-[Geist_Mono] text-text-primary mb-3">
      {score}%
    </div>
    <div className="h-1.5 w-full bg-border rounded-none overflow-hidden">
      <motion.div
        className={`h-full ${colorClass}`}
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, ease: "easeOut", delay }}
      />
    </div>
  </div>
);
