"use client";

import { Shield } from "lucide-react";

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-white border-t border-borderGray py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center justify-center space-y-6 text-center">
        
        {/* Branding icon & footer heading */}
        <div className="flex items-center space-x-2 text-primary">
          <Shield size={20} />
          <span className="font-serif text-lg font-bold tracking-wider text-charcoal">
            ADARSH JOHNSON
          </span>
        </div>

        {/* Short Legal Disclaimer */}
        <p className="text-xs text-charcoal/40 max-w-lg leading-relaxed font-medium">
          Disclaimer: This portfolio is intended for professional networking and representation purposes only. The information provided herein does not constitute legal advice, nor does it establish an attorney-client relationship.
        </p>

        {/* Footer Navigation */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
          <a href="#home" onClick={(e) => handleNavClick(e, "home")} className="hover:text-primary transition-colors">
            Home
          </a>
          <a href="#about" onClick={(e) => handleNavClick(e, "about")} className="hover:text-primary transition-colors">
            About
          </a>
          <a href="#education" onClick={(e) => handleNavClick(e, "education")} className="hover:text-primary transition-colors">
            Education
          </a>
          <a href="#experience" onClick={(e) => handleNavClick(e, "experience")} className="hover:text-primary transition-colors">
            Experience
          </a>
          <a href="#practice-areas" onClick={(e) => handleNavClick(e, "practice-areas")} className="hover:text-primary transition-colors">
            Practice Areas
          </a>
          <a href="#contact" onClick={(e) => handleNavClick(e, "contact")} className="hover:text-primary transition-colors">
            Contact
          </a>
        </div>

        {/* Divider line */}
        <div className="w-16 h-[1px] bg-borderGray" />

        {/* Core Copyright */}
        <div className="space-y-1">
          <p className="text-xs font-semibold text-charcoal">
            &copy; 2026 Adarsh Johnson. All Rights Reserved.
          </p>
          <p className="text-[10px] uppercase font-bold tracking-[0.15em] text-primary/80">
            Designed with professionalism, integrity, and excellence.
          </p>
        </div>

      </div>
    </footer>
  );
}
