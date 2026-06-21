import { Code2, Rss } from 'lucide-react';

const DiscordIcon = () => (
  <svg className="w-5 h-5 hover:text-brand-blue-light transition-colors text-text-secondary cursor-pointer" viewBox="0 0 127.14 96.36" fill="currentColor">
    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,52.8,6.83,77.19,77.19,0,0,0,49.5,0,105.15,105.15,0,0,0,19.06,8.07C-1.28,38.37-3.6,68,2,95.37a105.9,105.9,0,0,0,32,16.07,79.52,79.52,0,0,0,6.72-11A68.62,68.62,0,0,1,30.34,95c.87-.64,1.72-1.31,2.54-2A76.6,76.6,0,0,0,94,93c.82.68,1.67,1.35,2.54,2a68.62,68.62,0,0,1-10.42,5.43,79.52,79.52,0,0,0,6.72,11,105.9,105.9,0,0,0,32-16.07C130.66,68,128,38.37,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42,0C78.14,65.69,73,60,73,53S78.14,40.36,84.41,40.36,95.79,46,95.79,53,90.68,65.69,84.41,65.69Z"/>
  </svg>
);

const XIcon = () => (
  <svg className="w-4 h-4 hover:text-brand-blue-light transition-colors text-text-secondary cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5 hover:text-brand-blue-light transition-colors text-text-secondary cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export const Footer = () => {
  return (
    <footer className="bg-[#09090B] border-t border-border/40 text-sm">
      <div className="container-layout max-w-7xl py-16 grid grid-cols-1 md:grid-cols-6 gap-8 lg:gap-12">
        {/* Logo */}
        <div className="md:col-span-1">
          <div className="w-10 h-10 bg-brand-blue text-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(0,86,179,0.4)]">
            <Code2 className="w-6 h-6" />
          </div>
        </div>

        {/* Products */}
        <div className="md:col-span-1">
          <h4 className="font-[Geist] font-semibold text-brand-blue-light mb-6">
            Products
          </h4>
          <ul className="space-y-4">
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Agent</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Pull Request Reviews</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">IDE Reviews</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">CLI Reviews</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Plan</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">OSS</a></li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="md:col-span-1">
          <h4 className="font-[Geist] font-semibold text-brand-blue-light mb-6">
            Navigation
          </h4>
          <ul className="space-y-4">
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">About Us</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Features</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">FAQ</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">System Status</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Careers</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">DPA</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Startup Program</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Vulnerability Disclosure</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="md:col-span-1">
          <h4 className="font-[Geist] font-semibold text-brand-blue-light mb-6">
            Resources
          </h4>
          <ul className="space-y-4">
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Blog</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Docs</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Changelog</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Case Studies</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Trust Center</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Brand Guidelines</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Reports & Guides</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-1">
          <h4 className="font-[Geist] font-semibold text-brand-blue-light mb-6">
            Contact
          </h4>
          <ul className="space-y-4">
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Support</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Sales</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Pricing</a></li>
            <li><a className="text-text-secondary hover:text-text-primary transition-colors" href="#">Partnerships</a></li>
          </ul>
        </div>

        {/* Subscribe */}
        <div className="md:col-span-1 lg:col-span-1 xl:col-span-1 min-w-[280px]">
          <div className="flex bg-surface border border-border/60 rounded-xl overflow-hidden focus-within:border-brand-blue transition-colors">
            <input
              className="bg-transparent px-4 py-2.5 text-sm w-full outline-none placeholder:text-text-secondary/70 text-text-primary"
              placeholder="youremail@domain.com"
              type="email"
            />
            <button className="bg-transparent border-l border-border/60 text-brand-blue-light px-4 py-2.5 font-medium text-sm hover:bg-surface/80 transition-colors cursor-pointer">
              Subscribe
            </button>
          </div>
          <p className="text-[11px] text-text-secondary mt-4 leading-relaxed">
            By signing up you agree to our <a href="#" className="text-brand-blue-light hover:underline">Terms of Use</a> and authorize Argus to provide updates. We handle your data in accordance with <a href="#" className="text-brand-blue-light hover:underline">Argus Privacy Policy</a>.
          </p>
          
          {/* Social Icons matching CodeRabbit Footer Row */}
          <div className="flex items-center gap-5 mt-6 text-text-secondary">
            <DiscordIcon />
            <XIcon />
            <LinkedInIcon />
            <span className="cursor-pointer hover:text-brand-blue-light transition-colors"><Rss className="w-5 h-5" /></span>
          </div>
        </div>
      </div>
      
      <div className="container-layout max-w-7xl py-6 border-t border-border/30 flex flex-col md:flex-row items-center gap-6">
        <div className="flex items-center gap-4 text-xs text-text-secondary">
          <span className="text-text-primary cursor-pointer flex items-center gap-1">English <span className="text-[10px]">▼</span></span>
        </div>
        <div className="flex gap-4 md:ml-auto text-xs text-text-secondary">
          <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
          <span>Argus, Inc. © {new Date().getFullYear()}</span>
        </div>
      </div>
      
      {/* Hollow Outline Watermark matching CodeRabbit Footer Watermark */}
      <div className="w-full overflow-hidden flex justify-center py-4 pointer-events-none select-none">
         <h1 className="text-[12rem] font-[Geist] font-bold tracking-tighter leading-none whitespace-nowrap stroked-watermark">ARGUS</h1>
      </div>
    </footer>
  );
};
