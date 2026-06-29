"use client";

import Image from "next/image";
import { Download, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("contact");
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
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 bg-white overflow-hidden border-b border-borderGray"
    >
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-20" />

      {/* Subtle Scales of Justice Watermark */}
      <div className="absolute right-0 bottom-0 translate-y-10 translate-x-10 text-primary/[0.015] pointer-events-none select-none hidden lg:block -z-10">
        <svg width="450" height="450" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
          <path d="M12 3v18M12 5l9 3M12 5L3 8M6 8v9M18 8v9M6 17c-2 0-3-1-3-3s1-3 3-3 3 1 3 3-1 3-3 3zm12 0c-2 0-3-1-3-3s1-3 3-3 3 1 3 3-1 3-3 3z" />
        </svg>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream/30 border-l border-borderGray/50 -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Advocate Professional Statements */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
        >
          <div className="space-y-2">
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-primary">
              Advocate
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal leading-[1.1]">
              Adarsh Johnson
            </h1>
          </div>

          <p className="font-serif text-xl md:text-2xl text-charcoal/80 italic border-l-2 border-primary pl-4 py-1 leading-relaxed">
            "Dedicated legal professional committed to justice, integrity, and excellence in legal advocacy. Representing clients with research-driven arguments, ethical practice, and client-focused legal services before the Hon'ble High Court and District Courts."
          </p>

          <p className="text-base text-charcoal/70 max-w-xl leading-relaxed">
            Enrolled as an advocate, Adarsh combines extensive litigation preparation, detailed legal drafting, and thorough research credentials to offer comprehensive advocacy services at Gallant Lexis LLP.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <a
              href="/resume.pdf"
              download="Adarsh_Johnson_CV.pdf"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 px-7 border border-primary transition-all duration-200 text-sm tracking-wide focus:outline-none"
            >
              <Download size={18} className="mr-2" />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={handleContactClick}
              className="inline-flex items-center justify-center bg-white hover:bg-cream/40 text-primary font-semibold py-3.5 px-7 border border-primary/30 hover:border-primary transition-all duration-200 text-sm tracking-wide focus:outline-none"
            >
              <Mail size={18} className="mr-2" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Side: Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <div className="relative w-[280px] sm:w-[320px] md:w-[350px] aspect-[3/4] mx-auto select-none">
            {/* Elegant Offset Frame Accent (Placed behind) */}
            <div className="absolute inset-0 border border-primary translate-x-3.5 translate-y-3.5 rounded-none -z-10" />

            {/* Portrait Image Container (Placed in front, clipping children) */}
            <div className="relative w-full h-full bg-cream border border-borderGray rounded-none overflow-hidden shadow-md z-10">
              <Image
                src="/profile.jpg"
                alt="Adarsh Johnson, Junior Advocate"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 400px"
                style={{ objectFit: "cover", objectPosition: "top" }}
                className="hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
