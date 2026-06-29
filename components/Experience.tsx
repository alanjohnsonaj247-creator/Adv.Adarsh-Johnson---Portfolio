"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Users, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  title: string;
  institution: string;
  location?: string;
  date: string;
  role: string;
  responsibilities: string[];
}

const internships: ExperienceItem[] = [
  {
    title: "Legal Internship",
    institution: "Kerala Lokayukta",
    location: "Trivandrum, Kerala",
    date: "Oct 2023",
    role: "Intern",
    responsibilities: [
      "Researched statutory powers and objectives under the Kerala Lokayukta Act 1999.",
      "Analyzed legal provisions under Sections 3, 4, 6, 8, 10, 12 & 14 governing public administration compliance.",
      "Prepared briefing documents regarding anti-corruption and administrative oversight procedures.",
    ],
  },
  {
    title: "Legal Internship",
    institution: "Office of District Labour Officer",
    location: "Trivandrum, Kerala",
    date: "Feb 2024",
    role: "Intern",
    responsibilities: [
      "Analyzed structure, administrative functions, and enforcement procedures of the Labour Commission.",
      "Researched the quasi-judicial operations of labor tribunals and arbitration frameworks.",
      "Drafted legal briefs on dispute resolutions regarding employment terms and employee benefits.",
    ],
  },
  {
    title: "Legal Internship",
    institution: "Kerala State Commission for Scheduled Castes & Scheduled Tribes",
    location: "Trivandrum, Kerala",
    date: "Apr 2024",
    role: "Intern",
    responsibilities: [
      "Studied and categorized civil rights violations and community welfare legal files.",
      "Segregated case records, documents, and evidentiary filings to prepare dossiers for subsequent commission sittings.",
      "Assisted in reviewing compliance structures for protective legislations.",
    ],
  },
  {
    title: "Legal Internship",
    institution: "Office of Controller of Legal Metrology",
    location: "Trivandrum, Kerala",
    date: "Jun 2024",
    role: "Intern",
    responsibilities: [
      "Researched the Legal Metrology Act and standardizations governing weights, measures, and retail trading.",
      "Examined consumer protection rules, enforcement frameworks, and compliance audit guidelines.",
      "Prepared compliance reports regarding metrological standards and product labels.",
    ],
  },
  {
    title: "Advocacy & Administrative Internship",
    institution: "Sreekumar Associates Advocate Office & MLA Office",
    location: "Vanchiyoor & Vattiyoorkav, Trivandrum",
    date: "Nov 2023",
    role: "Intern",
    responsibilities: [
      "Drafted litigation petitions, responses, and case summaries under the guidance of senior advocates.",
      "Shadowed senior council during civil and criminal trial proceedings at Vanchiyoor Court.",
      "Coordinated public grievance registrations and facilitated legal-administrative coordination at the MLA office.",
    ],
  },
  {
    title: "Legal Internship",
    institution: "Kerala State Youth Commission",
    location: "Trivandrum, Kerala",
    date: "Dec 2022",
    role: "Intern",
    responsibilities: [
      "Analyzed legal cases, youth rights complaints, and policy recommendations handled by the commission.",
      "Attended formal commission sittings and hearings to observe administrative adjudication processes.",
      "Compiled research notes on legal protection policies concerning youth issues.",
    ],
  },
];

const organizational: ExperienceItem[] = [
  {
    title: "Magazine Editorial Board Member",
    institution: "Government Law College",
    location: "Trivandrum, Kerala",
    date: "2024",
    role: "Editorial Member",
    responsibilities: [
      "Collaborated in formatting, editorial vetting, and selection of articles for the annual college law journal.",
      "Facilitated structural layout edits, and coordinated publishing liaison with printing presses.",
    ],
  },
  {
    title: "Literary & Debate Club Convenor",
    institution: "Government Law College",
    location: "Trivandrum, Kerala",
    date: "2024",
    role: "Convenor",
    responsibilities: [
      "Organized inter-collegiate speech, debate, and oratory competitions.",
      "Structured weekly parliamentary debate practice sessions and trained students in public speaking.",
    ],
  },
  {
    title: "ADR Volunteer & Booth Manager",
    institution: "Taluk Legal Services Committee (TLSA)",
    location: "Malayinkeezh Panchayat, Kerala",
    date: "2023",
    role: "Volunteer",
    responsibilities: [
      "Managed administrative Help Desks and client registrations for the Alternate Dispute Resolution (Adalat).",
      "Assisted community attendees in understanding procedures for swift dispute resolutions.",
    ],
  },
  {
    title: "Placement Cell Coordinator",
    institution: "Government Law College",
    location: "Trivandrum, Kerala",
    date: "2023",
    role: "Coordinator",
    responsibilities: [
      "Liaised with leading corporate firms, senior counsels, and advocacy firms for campus recruitment.",
      "Organized career guidance counseling seminars and resume-building workshops.",
    ],
  },
  {
    title: "NSS Reception Committee Member",
    institution: "National Service Scheme (NSS)",
    location: "Peringam Panchayat, Kerala",
    date: "2023",
    role: "Volunteer / Reception Member",
    responsibilities: [
      "Supported organizing committees in arranging infrastructure for local Adalat camps.",
      "Greeted litigants and managed information desks to direct clients to specific mediation booths.",
    ],
  },
  {
    title: "Science Club Convenor",
    institution: "Sree Narayana College",
    location: "Kollam, Kerala",
    date: "2019",
    role: "Convenor",
    responsibilities: [
      "Planned and executed the college science exhibition and organized inter-departmental symposiums.",
      "Managed guest coordination, budgeting, and event promotions.",
    ],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"internships" | "organizational">("internships");

  return (
    <section id="experience" className="relative py-20 bg-cream/30 border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-12 space-y-1">
          <span className="font-serif italic text-base text-primary">
            Professional Background
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
            Work & Leadership Experience
          </h2>
          <div className="w-12 h-[2px] bg-primary mt-1" />
        </div>

        {/* Tab Toggle Navigation */}
        <div className="flex justify-center mb-16">
          <div className="bg-white border border-borderGray p-1 flex space-x-1 shadow-sm">
            <button
              suppressHydrationWarning
              onClick={() => setActiveTab("internships")}
              className={`flex items-center space-x-2 px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeTab === "internships"
                  ? "bg-primary text-white"
                  : "text-charcoal/70 hover:text-primary hover:bg-cream/40"
              }`}
            >
              <Briefcase size={16} />
              <span>Legal Internships</span>
            </button>
            <button
              suppressHydrationWarning
              onClick={() => setActiveTab("organizational")}
              className={`flex items-center space-x-2 px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                activeTab === "organizational"
                  ? "bg-primary text-white"
                  : "text-charcoal/70 hover:text-primary hover:bg-cream/40"
              }`}
            >
              <Users size={16} />
              <span>Leadership & College Roles</span>
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === "internships" && (
              <motion.div
                key="internships"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {internships.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white border border-borderGray p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-200 shadow-sm"
                  >
                    <div>
                      {/* Meta Info */}
                      <div className="flex justify-between items-start text-xs text-charcoal/50 font-medium mb-3">
                        <span className="flex items-center">
                          <Calendar size={12} className="mr-1" />
                          {item.date}
                        </span>
                        {item.location && (
                          <span className="flex items-center text-right">
                            <MapPin size={12} className="mr-1" />
                            {item.location}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-lg font-bold text-charcoal tracking-wide mb-1">
                        {item.institution}
                      </h3>
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">
                        {item.role}
                      </p>

                      <ul className="space-y-2 text-sm text-charcoal/70 mb-6">
                        {item.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 size={14} className="text-primary mr-2 mt-1 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "organizational" && (
              <motion.div
                key="organizational"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {organizational.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white border border-borderGray p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-200 shadow-sm"
                  >
                    <div>
                      {/* Meta Info */}
                      <div className="flex justify-between items-start text-xs text-charcoal/50 font-medium mb-3">
                        <span className="flex items-center">
                          <Calendar size={12} className="mr-1" />
                          Year: {item.date}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-charcoal tracking-wide mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">
                        {item.institution}
                      </p>

                      <ul className="space-y-2 text-sm text-charcoal/70 mb-6">
                        {item.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 size={14} className="text-primary mr-2 mt-1 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
