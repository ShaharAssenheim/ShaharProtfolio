"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects, type Project } from "@/lib/data";
import { useSection } from "@/hooks/useSection";
import SectionHeader from "@/components/SectionHeader";
import TechBadge from "@/components/TechBadge";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="relative group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:border-indigo-500/40 transition-all duration-300"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-[family-name:var(--font-syne)] font-bold text-[var(--text)] text-xl group-hover:gradient-text transition-all">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub size={18} />
            </motion.a>
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-indigo-400 hover:bg-indigo-500/10 transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink size={18} />
              </motion.a>
            )}
          </div>
        </div>

        <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => <TechBadge key={t} label={t} />)}
        </div>
      </div>

      {/* Hover glow */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${project.gradient}`} />
    </motion.div>
  );
}

export default function Projects() {
  const { ref, isInView } = useSection();

  return (
    <section id="projects" className="py-16 md:py-28 px-6 bg-[var(--bg-subtle)]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="04 / Projects"
          title="What I've Built"
          subtitle="A selection of projects spanning full-stack web apps, prediction platforms, and dashboards."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="https://github.com/ShaharAssenheim"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-indigo-400 transition-colors text-sm font-medium"
            whileHover={{ x: 4 }}
          >
            <FaGithub size={16} />
            More on GitHub
            <ExternalLink size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
