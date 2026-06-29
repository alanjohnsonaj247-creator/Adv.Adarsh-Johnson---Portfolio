"use client";

import { motion } from "framer-motion";
import {
  PenTool,
  Book,
  Film,
  Smile,
  Music,
  GraduationCap,
  Activity,
  Coffee,
  Globe2,
  CheckCircle2,
} from "lucide-react";

const legalSkills = [
  "Legal Research",
  "Legal Drafting",
  "Litigation",
  "Case Analysis",
  "Court Representation",
  "Client Consultation",
  "Legal Documentation",
  "Public Speaking",
  "Administrative Knowledge",
  "Research Writing",
];

const languages = [
  { name: "English", level: "Professional working proficiency" },
  { name: "Malayalam", level: "Native or bilingual proficiency" },
  { name: "Hindi", level: "Professional working proficiency" },
];

const interests = [
  { name: "Writing", icon: PenTool },
  { name: "Literature", icon: Book },
  { name: "Theatre Arts", icon: Smile },
  { name: "Film Direction", icon: Film },
  { name: "Acting", icon: Smile },
  { name: "Badminton", icon: Activity },
  { name: "Music", icon: Music },
  { name: "Cooking", icon: Coffee },
  { name: "Teaching", icon: GraduationCap },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 bg-white border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION 1: CORE SKILLS */}
        <div className="mb-20">
          <div className="flex flex-col mb-12 space-y-1">
            <span className="font-serif italic text-base text-primary">
              Core Competencies
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
              Legal Skills & Expertise
            </h2>
            <div className="w-12 h-[2px] bg-primary mt-1" />
          </div>

          <div className="flex flex-wrap gap-4 max-w-4xl">
            {legalSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-cream/40 border border-borderGray hover:border-primary/50 text-charcoal font-medium py-3 px-6 text-sm flex items-center space-x-2 transition-colors duration-200"
              >
                <CheckCircle2 size={16} className="text-primary shrink-0" />
                <span>{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TWO COLUMN GRID FOR LANGUAGES & INTERESTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* SECTION 2: LANGUAGES */}
          <div>
            <div className="flex flex-col mb-8 space-y-1">
              <span className="font-serif italic text-base text-primary">
                Communication
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal tracking-wide">
                Languages
              </h3>
              <div className="w-8 h-[2px] bg-primary mt-1" />
            </div>

            <div className="space-y-4">
              {languages.map((lang, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-cream/20 border border-borderGray p-5 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-cream text-primary flex items-center justify-center">
                      <Globe2 size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal">{lang.name}</h4>
                      <p className="text-xs text-charcoal/50 mt-0.5">{lang.level}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 3: INTERESTS */}
          <div>
            <div className="flex flex-col mb-8 space-y-1">
              <span className="font-serif italic text-base text-primary">
                Beyond Advocacy
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal tracking-wide">
                Interests & Disciplines
              </h3>
              <div className="w-8 h-[2px] bg-primary mt-1" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-white border border-borderGray p-4 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors duration-200"
                  >
                    <div className="text-primary/70 mb-2">
                      <Icon size={20} />
                    </div>
                    <span className="text-sm font-semibold text-charcoal/80">
                      {interest.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
