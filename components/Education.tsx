"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  result: string;
  details?: string;
}

const universityDegrees: EducationItem[] = [
  {
    degree: "LL.B (Bachelor of Laws)",
    institution: "Government Law College, Trivandrum, Kerala",
    year: "2025",
    result: "First Class (65.3%)",
    details: "Acquired deep understanding of litigation preparation, drafting, constitutional law, and procedural codes.",
  },
  {
    degree: "M.A. Public Administration",
    institution: "Indira Gandhi National Open University (IGNOU)",
    year: "2025",
    result: "First Division",
    details: "Studied administrative structures, public policy, governance, and public sector administrative processes.",
  },
  {
    degree: "B.Sc. Physics",
    institution: "Sree Narayana College, Kollam, Kerala",
    year: "2020",
    result: "CGPA 7.7 (Out of 10)",
    details: "Developed advanced analytical thinking and research skills. Served as College Magazine Editorial Board Member and Science Club Convenor.",
  },
];

const schoolDegrees: EducationItem[] = [
  {
    degree: "Higher Secondary (Class XII)",
    institution: "Government Higher Secondary School Puthoor, Kollam",
    year: "2017",
    result: "96% (Science stream, Kerala Board of Higher Education)",
    details: "Achieved outstanding scholastic performance.",
  },
  {
    degree: "CBSE Class X",
    institution: "Mar Baselios Public School, Kaithacode, Kollam",
    year: "2015",
    result: "CGPA 10 (Out of 10)",
    details: "Consistent academic performance, graduating with top honors.",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-20 bg-white border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 space-y-1">
          <span className="font-serif italic text-base text-primary">
            Academic Credentials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
            Education
          </h2>
          <div className="w-12 h-[2px] bg-primary mt-1" />
        </div>

        {/* University Level Credentials */}
        <div className="mb-16">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal/40 mb-6">
            Higher Education & Degrees
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {universityDegrees.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cream/20 border border-borderGray border-l-4 border-l-primary p-8 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between hover:shadow-md"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Class of {item.year}
                    </span>
                    <GraduationCap className="text-primary/70" size={20} />
                  </div>
                  
                  <h4 className="font-serif text-2xl font-bold text-charcoal tracking-wide mb-1 leading-snug">
                    {item.degree}
                  </h4>
                  <p className="text-sm font-semibold text-charcoal/80 mb-4">
                    {item.institution}
                  </p>
                  
                  {item.details && (
                    <p className="text-sm text-charcoal/70 mb-6 leading-relaxed">
                      {item.details}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-borderGray/60 flex items-center space-x-2 text-sm font-bold text-primary">
                  <Award size={16} />
                  <span>Result: {item.result}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* School Level Credentials */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal/40 mb-6">
            Secondary & Higher Secondary Education
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            {schoolDegrees.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cream/20 border border-borderGray border-l-4 border-l-primary p-8 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between hover:shadow-md"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Class of {item.year}
                    </span>
                    <GraduationCap className="text-primary/70" size={20} />
                  </div>
                  
                  <h4 className="font-serif text-2xl font-bold text-charcoal tracking-wide mb-1 leading-snug">
                    {item.degree}
                  </h4>
                  <p className="text-sm font-semibold text-charcoal/80 mb-4">
                    {item.institution}
                  </p>
                  
                  {item.details && (
                    <p className="text-sm text-charcoal/70 mb-6 leading-relaxed">
                      {item.details}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-borderGray/60 flex items-center space-x-2 text-sm font-bold text-primary">
                  <Award size={16} />
                  <span>Result: {item.result}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
