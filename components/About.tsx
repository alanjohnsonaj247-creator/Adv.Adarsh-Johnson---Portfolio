"use client";

import { motion } from "framer-motion";
import { Briefcase, Building, Landmark, Scale } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-20 bg-cream/30 border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12 space-y-1">
          <span className="font-serif italic text-base text-primary">
            Biography
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
            About Adarsh Johnson
          </h2>
          <div className="w-12 h-[2px] bg-primary mt-1" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Biography */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-charcoal/80 leading-relaxed text-base"
          >
            <p className="font-serif text-lg text-charcoal font-medium">
              Adarsh Johnson is a practicing Advocate with a strong academic background and deep-seated commitment to litigation, administrative compliance, and public law.
            </p>
            <p>
              Enrolled in the bar, Adarsh has developed a rigorous foundation in legal research and case analysis. His practice centers on a client-first approach, prioritizing meticulous preparation, ethical guidance, and objective-driven representation. He believes that effective advocacy begins with deep listening and is sustained through relentless case preparation and legal analysis.
            </p>
            <p>
              Adarsh has compiled extensive research credentials during his academic tenure at the Government Law College, Trivandrum, and through specialized internships with public bodies such as the Kerala Lokayukta, Kerala State Youth Commission, and the District Labour Office. This exposure has provided him with an advanced understanding of administrative procedures, labor standards, and constitutional governance.
            </p>
            <p>
              In court, Adarsh represents clients with research-backed legal briefs, advocating with clarity, integrity, and professional diligence. Committed to maintaining the highest ethical standards of the bar, he works proactively to translate complex statutes into robust litigation strategies that deliver justice for those he represents.
            </p>
          </motion.div>

          {/* Right Column: Current Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-white border border-borderGray p-8 relative shadow-sm">
              {/* Premium Corner Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary pointer-events-none" />
              
              <div className="flex items-center space-x-3 mb-6">
                <Scale className="text-primary" size={24} />
                <h3 className="font-serif text-xl font-bold text-charcoal tracking-wide">
                  Professional Standing
                </h3>
              </div>

              <div className="space-y-6">
                {/* Status */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream text-primary mt-0.5">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-charcoal/50 uppercase tracking-widest">
                      Current Status
                    </h4>
                    <p className="text-sm font-semibold text-charcoal mt-1">
                      Practicing Advocate
                    </p>
                  </div>
                </div>

                {/* Association */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream text-primary mt-0.5">
                    <Building size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-charcoal/50 uppercase tracking-widest">
                      Firm Association
                    </h4>
                    <p className="text-sm font-semibold text-charcoal mt-1">
                      Gallant Lexis LLP
                    </p>
                  </div>
                </div>

                {/* Jurisdiction */}
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-cream text-primary mt-0.5">
                    <Landmark size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-charcoal/50 uppercase tracking-widest">
                      Jurisdictions & Representation
                    </h4>
                    <ul className="text-sm text-charcoal font-medium mt-2 space-y-1.5 list-disc pl-4">
                      <li>Hon'ble High Court of Kerala</li>
                      <li>Hon'ble District Court, Thiruvananthapuram</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
