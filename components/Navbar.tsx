"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Experience", id: "experience" },
  { label: "Practice Areas", id: "practice-areas" },
  { label: "Achievements", id: "achievements" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Add shadow & thin border on scroll
      setIsScrolled(window.scrollY > 20);

      // Section tracker
      const scrollPosition = window.scrollY + 150; // offset for navbar height & padding
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white border-b border-borderGray shadow-sm py-3"
          : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Branding Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex flex-col group focus:outline-none"
        >
          <span className="font-serif text-xl md:text-2xl font-bold tracking-wide text-charcoal group-hover:text-primary transition-colors duration-200">
            ADARSH JOHNSON
          </span>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-primary/80">
            Advocate
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 py-1 border-b-2 cursor-pointer ${
                activeSection === item.id
                  ? "border-primary text-primary"
                  : "border-transparent text-charcoal/70 hover:text-primary"
              }`}
            >
              {item.label}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2.5 px-5 rounded-none border border-primary transition-all duration-200 cursor-pointer"
          >
            Consultation
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          suppressHydrationWarning
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-charcoal hover:text-primary focus:outline-none p-1"
          aria-label="Toggle mobile menu"
          id="mobile-menu-btn"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer (Solid Background, No Glassmorphism) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white border-b border-borderGray shadow-md flex flex-col p-6 lg:hidden space-y-4"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-base font-medium py-2 border-b border-borderGray/50 ${
                  activeSection === item.id
                    ? "text-primary font-semibold"
                    : "text-charcoal/80 hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="bg-primary hover:bg-primary-hover text-white text-center text-base font-semibold py-3 rounded-none transition-all duration-200 mt-2"
            >
              Book a Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
