import { Code2 } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#09090B] border-t border-border/40 text-sm">
      <div className="container-layout max-w-7xl py-16 grid grid-cols-1 md:grid-cols-6 gap-8 lg:gap-12">
        {/* Logo */}
        <div className="md:col-span-1">
          <div className="w-10 h-10 bg-indigo-accent text-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            <Code2 className="w-6 h-6" />
          </div>
        </div>

        {/* Products */}
        <div className="md:col-span-1">
          <h4 className="font-[Geist] font-medium text-indigo-accent mb-6">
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
          <h4 className="font-[Geist] font-medium text-indigo-accent mb-6">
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
          <h4 className="font-[Geist] font-medium text-indigo-accent mb-6">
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
          <h4 className="font-[Geist] font-medium text-indigo-accent mb-6">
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
          <div className="flex bg-surface border border-border/60 rounded-none overflow-hidden focus-within:border-indigo-accent transition-colors">
            <input
              className="bg-transparent px-4 py-2.5 text-sm w-full outline-none placeholder:text-text-secondary/70 text-text-primary"
              placeholder="youremail@domain.com"
              type="email"
            />
            <button className="bg-transparent border-l border-border/60 text-indigo-accent px-4 py-2.5 font-medium text-sm hover:bg-surface/80 transition-colors">
              Subscribe
            </button>
          </div>
          <p className="text-[11px] text-text-secondary mt-4 leading-relaxed">
            By signing up you agree to our <a href="#" className="text-indigo-accent hover:underline">Terms of Use</a> and authorize Argus to provide occasional updates about products and solutions. You understand that you can opt out at any time and that your data will be handled in accordance with <a href="#" className="text-indigo-accent hover:underline">Argus Privacy Policy</a>.
          </p>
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
      
      {/* Huge subtle text overlaying bottom */}
      <div className="w-full overflow-hidden flex justify-center py-4 opacity-5 pointer-events-none select-none">
         <h1 className="text-[12rem] font-[Geist] font-bold tracking-tighter leading-none whitespace-nowrap text-white">ARGUS</h1>
      </div>
    </footer>
  );
};
