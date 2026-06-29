"use client";

import { motion } from "framer-motion";
import {
  Gavel,
  Book,
  FileSpreadsheet,
  Briefcase,
  Search,
  PenTool,
  Award,
  Globe,
  Layers,
} from "lucide-react";

interface PracticeItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

const practices: PracticeItem[] = [
  {
    title: "Civil Litigation",
    description:
      "Formulating arguments, preparing filings, and representing client interests in private disputes, property conflicts, and breach of contract cases.",
    icon: Gavel,
  },
  {
    title: "Constitutional Law",
    description:
      "Advocating for fundamental rights and civil liberties. Drafting writs and legal briefs invoking constitutional remedies.",
    icon: Book,
  },
  {
    title: "Administrative Law",
    description:
      "Counseling on issues involving regulatory authorities, government departments, administrative compliance, and public tribunals.",
    icon: FileSpreadsheet,
  },
  {
    title: "Labour Law",
    description:
      "Assisting in employment disputes, compliance, statutory labor benefits, and administrative representations before labor offices.",
    icon: Briefcase,
  },
  {
    title: "Legal Research",
    description:
      "Conducting extensive precedent search and statutory interpretation to formulate airtight arguments for litigation cases.",
    icon: Search,
  },
  {
    title: "Legal Drafting",
    description:
      "Formulating legally precise plaints, petitions, written statements, notifications, legal notices, and contractual agreements.",
    icon: PenTool,
  },
  {
    title: "Court Representation",
    description:
      "Presenting arguments and representing clients effectively before the High Court of Kerala and District Courts.",
    icon: Award,
  },
  {
    title: "Public Law",
    description:
      "Handling legal matters regarding public decisions, public sector actions, and issues intersecting with governance and the public interest.",
    icon: Globe,
  },
  {
    title: "Case Analysis",
    description:
      "Deconstructing complex evidentiary files and case records to evaluate merits, risks, and build tactical litigation strategies.",
    icon: Layers,
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="relative py-20 bg-white border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 space-y-1">
          <span className="font-serif italic text-base text-primary">
            Key Competencies
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
            Areas of Practice
          </h2>
          <div className="w-12 h-[2px] bg-primary mt-1" />
        </div>

        {/* Practice Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-cream/20 border border-borderGray p-8 hover:border-primary/50 transition-all duration-300 group hover:shadow-md"
              >
                <div className="w-12 h-12 bg-cream text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </div>

                <h3 className="font-serif text-xl font-bold text-charcoal tracking-wide mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-charcoal/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
