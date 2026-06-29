"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Compass, Landmark, Star, BookOpen } from "lucide-react";

interface AchievementItem {
  title: string;
  category: string;
  year?: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const achievements: AchievementItem[] = [
  {
    title: "KSERC - Qualified Advocate Contractual Post",
    category: "Professional Rank",
    year: "2nd Rank",
    description:
      "Successfully qualified for the contractual post of Advocate at the Kerala State Electricity Regulatory Commission (KSERC), achieving the 2nd Rank statewide.",
    icon: Landmark,
  },
  {
    title: "University of Kerala Debate Prize Holder",
    category: "Literary & Oratory",
    year: "2023, 2024",
    description:
      "Secured top honors and debate championships in the University of Kerala debate circuits, representing Government Law College, Trivandrum.",
    icon: Trophy,
  },
  {
    title: "M.A. Public Administration - First Division",
    category: "Academic Excellence",
    year: "2025",
    description:
      "Conferred M.A. in Public Administration from Indira Gandhi National Open University (IGNOU) with First Division honors.",
    icon: BookOpen,
  },
  {
    title: "University of Kerala Mono Act Prize Holder",
    category: "Theatre Arts",
    year: "2020",
    description:
      "Awarded top distinctions in Mono Act performances at the University of Kerala arts festival, demonstrating communication and presentation prowess.",
    icon: Star,
  },
  {
    title: "School Topper (CBSE)",
    category: "Academic Distinction",
    year: "2015",
    description:
      "Graduated CBSE Class X with a perfect 10 CGPA, topping the institution at Mar Baselios Public School, Kaithacode, Kollam.",
    icon: Award,
  },
  {
    title: "Oratory, Literary & Theatre Competitions Winner",
    category: "Co-curricular Honours",
    description:
      "Consistent winner across various inter and intra-collegiate public speaking, youth parliamentary, creative writing, and theatrical festivals.",
    icon: Compass,
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 bg-cream/30 border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 space-y-1">
          <span className="font-serif italic text-base text-primary">
            Honours & Recognition
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
            Achievements
          </h2>
          <div className="w-12 h-[2px] bg-primary mt-1" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white border border-borderGray p-8 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md group"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:-translate-y-0.5">
                      <Icon size={24} />
                    </div>
                    {item.year && (
                      <span className="text-xs font-semibold text-primary bg-primary/5 px-2.5 py-1 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105 group-hover:-translate-y-0.5">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-bold tracking-widest text-primary/80 uppercase">
                    {item.category}
                  </span>
                  
                  <h3 className="font-serif text-lg font-bold text-charcoal tracking-wide mt-2 mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-charcoal/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
