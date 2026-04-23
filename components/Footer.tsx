"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "@/lib/data";

const socials = [
  { icon: FaGithub, href: personal.github, label: "GitHub" },
  { icon: FaLinkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.p
          className="text-[var(--text-muted)] text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Built with{" "}
          <span className="text-indigo-400 font-medium">Next.js</span> &amp;{" "}
          <span>☕</span> by{" "}
          <span className="text-[var(--text)] font-medium">
            Shahar Assenheim
          </span>{" "}
          &copy; {new Date().getFullYear()}
        </motion.p>

        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[var(--text-muted)] hover:text-indigo-400 transition-colors"
              whileHover={{ y: -3, scale: 1.2 }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
