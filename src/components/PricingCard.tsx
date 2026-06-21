import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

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
};

const VerticalCard = ({
  tier,
  description,
  price,
  interval,
  billedAs,
  features,
  buttonText = "Start Free Trial"
}: PricingCardProps) => {
  return (
    <div className="border border-border/50 bg-[#0C0C0E]/60 backdrop-blur-md rounded-none p-8 lg:p-10 flex flex-col h-full hover:border-indigo-accent/30 transition-colors">
      <div className="mb-10">
        <h3 className="text-2xl lg:text-3xl text-text-primary font-[Geist] font-medium mb-4 tracking-tight">
          {tier}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed max-w-[280px]">
          {description}
        </p>
      </div>

      <div className="mb-10">
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-4xl lg:text-5xl font-[Geist] text-text-primary font-medium tracking-tight">
            {price}
          </span>
          {interval && (
            <span className="text-text-secondary text-sm">
              {interval}
            </span>
          )}
        </div>
        {billedAs && (
          <div className="text-text-secondary text-sm">{billedAs}</div>
        )}
      </div>

      <ul className="space-y-4 flex-grow mb-10">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-text-primary/90">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-indigo-accent mt-0.5" />
            <span className="leading-relaxed">{feature.text}</span>
          </li>
        ))}
      </ul>
      
      {/* If there's no price (Enterprise), button might say Talk to Us */}
      {buttonText && (
        <button className="w-full py-3.5 rounded-none border border-border hover:border-indigo-accent/50 text-text-primary hover:bg-surface transition-all text-sm font-medium mt-auto shadow-sm">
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
    <div className="border border-border/50 bg-[#0C0C0E]/60 backdrop-blur-md rounded-none p-8 lg:p-10 flex flex-col md:flex-row md:items-center gap-8 lg:gap-12 hover:border-indigo-accent/30 transition-colors">
      <div className="md:w-[35%] flex flex-col">
        <h3 className="text-2xl text-text-primary font-[Geist] font-medium mb-2 tracking-tight">
          {tier}
        </h3>
        <p className="text-text-secondary text-sm mb-6">
          {description}
        </p>
        {price && (
          <div className="flex items-baseline gap-1 mt-auto">
            <span className="text-4xl font-[Geist] text-text-primary font-medium tracking-tight">
              {price}
            </span>
            {interval && (
              <span className="text-text-secondary text-sm">
                {interval}
              </span>
            )}
          </div>
        )}
      </div>
      
      <div className="md:w-[45%]">
        <ul className="space-y-4">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-text-primary/90">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-indigo-accent mt-0.5" />
              <span className="leading-relaxed">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:w-[20%] flex justify-end items-center">
        <button className="w-full md:w-auto px-8 py-3.5 rounded-none border border-indigo-accent/50 text-text-primary hover:bg-indigo-accent/5 transition-all text-sm font-medium whitespace-nowrap shadow-[0_0_15px_rgba(99,102,241,0.1)]">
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
      {/* CodeRabbit faint grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <div className="container-layout relative z-10 max-w-7xl mx-auto">
        
        {/* Toggle Switch */}
        <div className="flex justify-start items-center gap-4 mb-10 pl-2">
          <span className={`text-sm ${!isAnnual ? 'text-text-primary font-medium' : 'text-text-secondary'}`}>
            Monthly
          </span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-[52px] h-7 bg-surface border border-border/80 rounded-full flex items-center p-1 cursor-pointer transition-colors relative"
            aria-label="Toggle annual billing"
          >
            <motion.div 
              className="w-5 h-5 bg-text-primary rounded-full shadow-sm"
              animate={{ x: isAnnual ? 24 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm ${isAnnual ? 'text-text-primary font-medium' : 'text-text-secondary'}`}>
            Annual
          </span>
          <span className="text-[11px] font-medium text-indigo-accent border border-indigo-accent/20 bg-indigo-accent/10 px-2.5 py-0.5 rounded-none ml-1">
            Save 20%
          </span>
        </div>

        {/* 3 Vertical Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-8">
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
