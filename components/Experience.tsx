"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, ChevronRight, Download } from "lucide-react";
import Image from "next/image";
import { experiences, educationHistory, type Experience } from "@/lib/data";
import { slideInLeft } from "@/lib/animations";
import { useSection } from "@/hooks/useSection";
import SectionHeader from "@/components/SectionHeader";
import TechBadge from "@/components/TechBadge";

const TYPE_STYLES = {
  work: {
    icon: Briefcase,
    badge: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
    dot: "bg-indigo-500 shadow-indigo-500/50",
  },
  education: {
    icon: GraduationCap,
    badge: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    dot: "bg-purple-500 shadow-purple-500/50",
  },
  military: {
    icon: GraduationCap,
    badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    dot: "bg-emerald-500 shadow-emerald-500/50",
  },
} as const;

const TABS = [
  { id: "experience" as const, label: "Experience", icon: Briefcase },
  { id: "education" as const, label: "Education", icon: GraduationCap },
];

function TimelineCard({ item, index, isInView }: { item: Experience; index: number; isInView: boolean }) {
  const { icon: Icon, badge, dot } = TYPE_STYLES[item.type];

  return (
    <motion.div
      className="relative pl-10"
      variants={slideInLeft}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      transition={{ delay: index * 0.12 }}
    >
      <span className={`absolute left-0 top-5 w-3.5 h-3.5 rounded-full shadow-lg -translate-x-[7px] ${dot}`} />

      <div className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3">
            {item.logo ? (
              <div className="relative flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm shadow-black/10">
                <Image
                  src={item.logo}
                  alt={item.logoAlt ?? `${item.company} logo`}
                  fill
                  sizes="64px"
                  className="object-contain p-1.5"
                />
              </div>
            ) : (
              <div className={`p-2 rounded-lg border ${badge}`}>
                <Icon size={16} />
              </div>
            )}
            <div>
              <h3 className="font-[family-name:var(--font-syne)] font-bold text-[var(--text)] text-base leading-normal">
                {item.role}
              </h3>
              <p className="mt-0.5 text-indigo-400 font-medium text-sm leading-snug">{item.company}</p>
              {item.subtitle && (
                <p className="mt-0.5 text-xs italic text-[var(--text-muted)]">{item.subtitle}</p>
              )}
            </div>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border)] shrink-0">
            {item.period}
          </span>
        </div>

        <ul className="space-y-2 mb-4">
          {item.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
              <ChevronRight size={14} className="text-indigo-400 shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {item.tech && item.tech.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border)]">
            {item.tech.map((t) => <TechBadge key={t} label={t} />)}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, isInView } = useSection();
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");
  const items = activeTab === "experience" ? experiences : educationHistory;

  return (
    <section id="experience" className="py-16 md:py-28 px-6 bg-[var(--bg-subtle)]" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeader label="02 / Resume" title="My Journey" />
          <motion.a
            href="/Shahar_Assenheim_CV.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-indigo-500/50 text-indigo-400 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 text-sm font-semibold transition-all shrink-0 self-start sm:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={15} />
            Download CV
          </motion.a>
        </div>

        {/* Tabs */}
        <motion.div
          className="flex gap-1 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] w-fit mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`relative flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === id ? "text-white" : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {activeTab === id && (
                <motion.span
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-lg bg-indigo-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={15} className="relative z-10" />
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border)]" />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="space-y-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {items.map((item, i) => (
                <TimelineCard key={`${item.company}-${i}`} item={item} index={i} isInView={isInView} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
