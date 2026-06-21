import { Check } from 'lucide-react';

export const ComparisonTable = () => {
  return (
    <section className="py-32 bg-[#030712] relative overflow-hidden">
      {/* Subtle blue grid overlay */}
      <div className="absolute inset-0 blue-grid opacity-25 pointer-events-none"></div>
      
      <div className="container-layout max-w-5xl relative z-10">
        <h2 className="font-[Geist] text-3xl md:text-4xl font-semibold text-text-primary text-center mb-20 tracking-tight">
          Compare features
        </h2>
        <div className="overflow-x-auto pb-8">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className="py-6 font-[Geist] text-[11px] font-semibold uppercase tracking-wider text-text-secondary w-[40%]">
                  Features
                </th>
                <th className="py-6 font-[Geist] text-xl font-medium text-text-primary w-[20%]">
                  Starter
                </th>
                <th className="py-6 font-[Geist] text-xl font-semibold text-brand-blue-light w-[20%]">
                  Pro
                </th>
                <th className="py-6 font-[Geist] text-xl font-medium text-text-primary w-[20%]">
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Review Intelligence */}
              <tr>
                <td colSpan={4} className="py-10 font-[Geist] text-[11px] font-bold text-brand-blue-light tracking-[0.2em] uppercase">
                  Review Intelligence
                </td>
              </tr>
              <TableRow
                feature="Automatic Code Review"
                starter={<Check className="text-emerald-500 w-5 h-5" />}
                pro={<Check className="text-brand-blue-light w-5 h-5" />}
                enterprise={<Check className="text-emerald-500 w-5 h-5" />}
              />
              <TableRow
                feature="Organizational Memory"
                starter={<span className="text-text-secondary text-sm">—</span>}
                pro={<Check className="text-brand-blue-light w-5 h-5" />}
                enterprise={<Check className="text-emerald-500 w-5 h-5" />}
              />
              <TableRow
                feature="Context-Aware Suggestions"
                starter={<span className="text-text-secondary text-sm">Basic</span>}
                pro={<span className="text-text-primary text-sm font-semibold">Advanced</span>}
                enterprise={<span className="text-text-primary text-sm font-semibold">Custom Model</span>}
              />

              {/* Risk Intelligence */}
              <tr>
                <td colSpan={4} className="py-10 font-[Geist] text-[11px] font-bold text-brand-blue-light tracking-[0.2em] uppercase">
                  Risk Intelligence
                </td>
              </tr>
              <TableRow
                feature="Risk Scoring (0-100)"
                starter={<Check className="text-emerald-500 w-5 h-5" />}
                pro={<Check className="text-brand-blue-light w-5 h-5" />}
                enterprise={<Check className="text-emerald-500 w-5 h-5" />}
              />
              <TableRow
                feature="False Positive Learning"
                starter={<span className="text-text-secondary text-sm">—</span>}
                pro={<Check className="text-brand-blue-light w-5 h-5" />}
                enterprise={<Check className="text-emerald-500 w-5 h-5" />}
              />
              <TableRow
                feature="Performance Regressions"
                starter={<span className="text-text-secondary text-sm">—</span>}
                pro={<Check className="text-brand-blue-light w-5 h-5" />}
                enterprise={<Check className="text-emerald-500 w-5 h-5" />}
              />

              {/* Support */}
              <tr>
                <td colSpan={4} className="py-10 font-[Geist] text-[11px] font-bold text-brand-blue-light tracking-[0.2em] uppercase">
                  Support
                </td>
              </tr>
              <TableRow
                feature="Support Level"
                starter={<span className="text-text-secondary text-sm">Community</span>}
                pro={<span className="text-text-primary text-sm">Priority Email</span>}
                enterprise={<span className="text-text-primary text-sm">24/7 Slack Connect</span>}
              />
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const TableRow = ({
  feature,
  starter,
  pro,
  enterprise,
}: {
  feature: string;
  starter: React.ReactNode;
  pro: React.ReactNode;
  enterprise: React.ReactNode;
}) => (
  <tr className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
    <td className="py-5 text-sm text-text-primary font-medium">{feature}</td>
    <td className="py-5">{starter}</td>
    <td className="py-5">{pro}</td>
    <td className="py-5">{enterprise}</td>
  </tr>
);
