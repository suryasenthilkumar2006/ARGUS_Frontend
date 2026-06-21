import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

type PlanFeature = {
  text: string;
};

type PricingCardProps = {
  tier: string;
  description: string;
  price?: string;
  interval?: string;
  billedAs?: string;
  features: PlanFeature[];
  buttonText?: string;
  isPopular?: boolean;
};

const VerticalCard = ({
  tier,
  description,
  price,
  interval,
  billedAs,
  features,
  buttonText = "Start Free Trial",
  isPopular = false,
}: PricingCardProps) => {
  return (
    <div className={`relative border backdrop-blur-md rounded-2xl p-8 lg:p-10 flex flex-col h-full transition-all duration-300 ${
      isPopular 
        ? 'border-brand-blue/60 bg-slate-900/70 shadow-[0_0_50px_-12px_rgba(59,130,246,0.25)]' 
        : 'border-[0.5px] border-white/[0.08] bg-slate-900/50 shadow-lg shadow-black/40 hover:border-slate-600 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)]'
    }`}>
      
      {isPopular && (
        <span className="absolute -top-3.5 left-6 bg-brand-blue text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
          Most Popular
        </span>
      )}

      <div className="mb-8">
        <h3 className="text-2xl lg:text-3xl text-text-primary font-[Geist] font-semibold mb-3 tracking-tight">
          {tier}
        </h3>
        <p className="text-text-secondary text-[13px] leading-relaxed min-h-[40px]">
          {description}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1.5 mb-1">
          <span className="text-4.5xl lg:text-5xl font-[Geist] text-text-primary font-bold tracking-tight">
            {price}
          </span>
          {interval && (
            <span className="text-text-secondary text-sm font-medium">
              {interval}
            </span>
          )}
        </div>
        {billedAs && (
          <div className="text-text-secondary/80 text-xs font-medium">{billedAs}</div>
        )}
      </div>

      <ul className="space-y-4 flex-grow mb-8 border-t border-border/40 pt-6">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-[13px] text-text-primary/90">
            <div className="mt-0.5 rounded-full bg-brand-blue/10 p-0.5 border border-brand-blue/20">
              <Check className="w-3.5 h-3.5 text-brand-blue-light shrink-0" />
            </div>
            <span className="leading-relaxed">{feature.text}</span>
          </li>
        ))}
      </ul>
      
      {buttonText && (
        <button className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm active:scale-[0.98] ${
          isPopular 
            ? 'bg-brand-blue text-white hover:bg-brand-blue-hover hover:shadow-[0_0_20px_rgba(0,86,179,0.3)]' 
            : 'border border-border/80 hover:border-brand-blue-light/50 text-text-primary hover:bg-brand-blue-slate/50'
        }`}>
          {buttonText}
        </button>
      )}
    </div>
  );
};

const HorizontalCard = ({
  tier,
  description,
  price,
  interval,
  features,
  buttonText
}: PricingCardProps) => {
  return (
    <div className="border-[0.5px] border-white/[0.08] bg-slate-900/50 shadow-lg shadow-black/40 backdrop-blur-md rounded-2xl p-8 lg:p-10 flex flex-col md:flex-row md:items-center gap-8 lg:gap-12 hover:border-slate-600 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)] transition-all duration-300">
      <div className="md:w-[35%] flex flex-col">
        <h3 className="text-2xl text-text-primary font-[Geist] font-semibold mb-2 tracking-tight">
          {tier}
        </h3>
        <p className="text-text-secondary text-[13px] mb-5">
          {description}
        </p>
        {price && (
          <div className="flex items-baseline gap-1 mt-auto">
            <span className="text-4xl font-[Geist] text-text-primary font-bold tracking-tight">
              {price}
            </span>
            {interval && (
              <span className="text-text-secondary text-sm font-medium">
                {interval}
              </span>
            )}
          </div>
        )}
      </div>
      
      <div className="md:w-[45%] md:border-l md:border-border/40 md:pl-8">
        <ul className="space-y-3.5">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-[13px] text-text-primary/90">
              <div className="mt-0.5 rounded-full bg-brand-blue/10 p-0.5 border border-brand-blue/20">
                <Check className="w-3.5 h-3.5 text-brand-blue-light shrink-0" />
              </div>
              <span className="leading-relaxed">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:w-[20%] flex justify-end items-center">
        <button className="w-full md:w-auto px-6 py-3 rounded-xl border border-brand-blue/50 text-text-primary hover:bg-brand-blue/10 transition-all duration-200 text-sm font-semibold whitespace-nowrap shadow-[0_0_15px_rgba(0,86,179,0.1)] cursor-pointer active:scale-95">
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Blue faint grid background */}
      <div className="absolute inset-0 blue-grid opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* CodeRabbit Radial Glow behind pricing grid */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-full max-w-7xl pro-glow pointer-events-none"></div>

      <div className="container-layout relative z-10 max-w-7xl mx-auto px-4">
        
        {/* Toggle Switch */}
        <div className="flex justify-center md:justify-start items-center gap-4 mb-14 pl-2">
          <span className={`text-sm transition-colors duration-200 ${!isAnnual ? 'text-text-primary font-semibold' : 'text-text-secondary'}`}>
            Monthly Billing
          </span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-[56px] h-8 bg-surface border border-border/80 rounded-full flex items-center p-1 cursor-pointer transition-colors relative"
            aria-label="Toggle annual billing"
          >
            <motion.div 
              className="w-5.5 h-5.5 bg-brand-blue rounded-full shadow-sm"
              animate={{ x: isAnnual ? 26 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm transition-colors duration-200 ${isAnnual ? 'text-text-primary font-semibold' : 'text-text-secondary'}`}>
            Annual Billing
          </span>
          <span className="text-[11px] font-semibold text-brand-blue-light border border-brand-blue/20 bg-brand-blue/10 px-2.5 py-0.5 rounded-full ml-1 animate-pulse">
            Save 20%
          </span>
        </div>

        {/* 3 Vertical Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12">
          <VerticalCard
            tier="Pro"
            description="Comprehensive Pull Request Reviews & Insights"
            price={isAnnual ? "$19" : "$24"}
            interval="/mo/user"
            billedAs={isAnnual ? "Billed annually" : "Billed monthly"}
            buttonText="Start 14-Day Trial"
            features={[
              { text: "Linters and SAST tools support" },
              { text: "Jira & Linear Integrations" },
              { text: "Agentic Chat with Argus" },
              { text: "Product analytics dashboards" },
              { text: "Customizable reports" },
              { text: "Docstring generation" },
              { text: "MCP connections" },
              { text: "Linked repository analysis" },
              { text: "Built-in pre-merge checks" },
              { text: "Finishing Touches: Docstring and Autofix" },
            ]}
          />
          <VerticalCard
            tier="Pro Plus"
            description="Advanced organizational memory & performance regression"
            price={isAnnual ? "$39" : "$48"}
            interval="/mo/user"
            billedAs={isAnnual ? "Billed annually" : "Billed monthly"}
            buttonText="Start 14-Day Trial"
            isPopular={true}
            features={[
              { text: "All Pro Plan Features" },
              { text: "Custom Pre-Merge Checks" },
              { text: "Finishing Touches: UTG, simplify, merge conflict resolution" },
              { text: "Argus Plan product" },
              { text: "Higher limits across the product" },
            ]}
          />
          <VerticalCard
            tier="Enterprise"
            description="Our most robust tier, delivering centralized quality guardrails, institutional security, and dedicated strategic support."
            price="Talk to us"
            buttonText="Contact Sales"
            features={[
              { text: "All Pro Plus Plan Features" },
              { text: "Custom RBAC, SSO and Audit Logging" },
              { text: "API access" },
              { text: "Self-hosting option" },
              { text: "Multi-org support" },
              { text: "SLA support" },
              { text: "Technical enablement and dedicated CSM" },
              { text: "Pay via AWS/GCP Marketplace" },
              { text: "Vendor security review and agreement redlines" },
              { text: "Custom setup including ALB, etc." },
            ]}
          />
        </div>

        {/* Horizontal Cards */}
        <div className="space-y-6 lg:space-y-8">
          <HorizontalCard
            tier="Usage-based add-on"
            description="Unrestricted CLI and PR Reviews"
            features={[
              { text: "Unlimited code reviews across every agentic coding loop" },
              { text: "Full control over usage and scaling through the dashboard" },
              { text: "Flexible purchase options (one-time & monthly subscription)" },
            ]}
            buttonText="Buy credits"
          />
          
          <HorizontalCard
            tier="Free"
            description="Get summarization for each Pull request"
            price="$0"
            interval="/mo/user"
            features={[
              { text: "Includes a 14-day free usage of the Pro Plus plan. No credit card required" },
              { text: "Unlimited public and private repositories" },
              { text: "PR summarization" },
              { text: "Reviews in IDE/CLI" },
            ]}
            buttonText="Sign up for free"
          />
        </div>

      </div>
    </section>
  );
};
