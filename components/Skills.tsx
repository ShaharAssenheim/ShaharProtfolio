"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { stagger, springItem } from "@/lib/animations";
import { useSection } from "@/hooks/useSection";
import SectionHeader from "@/components/SectionHeader";

const CATEGORY_STYLES: Record<string, { dot: string; badge: string }> = {
  Frontend: {
    dot: "bg-indigo-500",
    badge: "border-indigo-500/40 hover:border-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10",
  },
  Backend: {
    dot: "bg-purple-500",
    badge: "border-purple-500/40 hover:border-purple-400 hover:text-purple-300 hover:bg-purple-500/10",
  },
  Database: {
    dot: "bg-cyan-500",
    badge: "border-cyan-500/40 hover:border-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10",
  },
  Tools: {
    dot: "bg-pink-500",
    badge: "border-pink-500/40 hover:border-pink-400 hover:text-pink-300 hover:bg-pink-500/10",
  },
};

export default function Skills() {
  const { ref, isInView } = useSection();

  return (
    <section id="skills" className="py-16 md:py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="03 / Skills"
          title="My Toolkit"
          subtitle="Technologies and tools I use to bring ideas to life — across the full stack."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((group, gi) => {
            const styles = CATEGORY_STYLES[group.category];
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + gi * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className={`w-2.5 h-2.5 rounded-full ${styles.dot}`} />
                  <h3 className="font-[family-name:var(--font-syne)] font-semibold text-[var(--text)] text-sm uppercase tracking-wider">
                    {group.category}
                  </h3>
                </div>

                <motion.div
                  className="flex flex-wrap gap-2"
                  variants={stagger}
                  initial="hidden"
                  animate={isInView ? "show" : "hidden"}
                >
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={springItem}
                      className={`px-3 py-1.5 rounded-full border text-sm font-medium text-[var(--text-muted)] bg-[var(--bg-card)] cursor-default transition-all duration-200 ${styles.badge}`}
                      whileHover={{ y: -3, scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
