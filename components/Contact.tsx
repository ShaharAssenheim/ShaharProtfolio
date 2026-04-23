"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/animations";
import { useSection } from "@/hooks/useSection";
import SectionHeader from "@/components/SectionHeader";

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
    color: "hover:text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/50",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "ShaharAssenheim",
    href: personal.github,
    color: "hover:text-purple-400 hover:bg-purple-500/10 hover:border-purple-500/50",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "shahar-assenheim",
    href: personal.linkedin,
    color: "hover:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50",
  },
];

export default function Contact() {
  const { ref, isInView } = useSection();

  return (
    <section id="contact" className="py-16 md:py-28 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <SectionHeader
          label="05 / Contact"
          title={<>Let&apos;s Build <span className="gradient-text">Something</span></>}
          subtitle="I'm open to new opportunities, collaborations, or just a good conversation about tech. Drop me a message — I'll get back to you."
          align="center"
        />

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
          variants={stagger}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {CONTACT_LINKS.map(({ icon: Icon, label, value, href, color }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              variants={fadeUp}
              className={`flex items-center gap-3 px-5 py-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-all duration-200 group ${color}`}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon size={20} />
              <div className="text-left">
                <p className="text-xs font-mono opacity-60 uppercase tracking-wider">{label}</p>
                <p className="text-sm font-medium">{value}</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href={`mailto:${personal.email}`}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-xl shadow-indigo-500/20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Mail size={18} />
          Say Hello
        </motion.a>
      </div>
    </section>
  );
}
