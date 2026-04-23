"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { personal, stats } from "@/lib/data";
import { useCountUp } from "@/hooks/useCountUp";

const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "React Developer",
  "Node.js Engineer",
  "C# / .NET Developer",
];

function StatItem({ value, label, delay }: { value: number; label: string; delay: number }) {
  const { count, ref } = useCountUp(value);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col"
    >
      <span className="font-[family-name:var(--font-syne)] text-3xl font-bold gradient-text leading-none">
        {count}+
      </span>
      <span className="text-xs text-[var(--text-muted)] mt-1 uppercase tracking-wider">{label}</span>
    </motion.div>
  );
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const rightRef = useRef(null);
  const rightInView = useInView(rightRef, { once: true });

  // Typewriter
  useEffect(() => {
    if (isPaused) return;
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setIsPaused(true);
            setTimeout(() => { setIsPaused(false); setIsDeleting(true); }, 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(current.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 85
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, isPaused]);


  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20 px-6"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/3 -left-32 w-[560px] h-[560px] rounded-full bg-indigo-500/6 blur-3xl dark:bg-indigo-500/10"
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-[480px] h-[480px] rounded-full bg-purple-500/6 blur-3xl dark:bg-purple-500/10"
          animate={{ x: [0, -35, 0], y: [0, 40, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-pink-500/4 blur-3xl dark:bg-pink-500/6"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid md:grid-cols-[420px_1fr] gap-8 lg:gap-14 items-center">

        {/* ── Profile photo ── */}
        <motion.div
          className="relative mx-auto flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Soft glow behind the circle */}
          <div className="absolute w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />

          {/* Spinning gradient ring */}
          <motion.div
            className="absolute w-[390px] h-[390px] rounded-full"
            style={{
              background: "conic-gradient(from 0deg, #6366f1, #a855f7, #ec4899, #6366f1)",
              padding: "2.5px",
              borderRadius: "9999px",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-full h-full rounded-full bg-[var(--bg)]" />
          </motion.div>

          {/* Photo circle */}
          <div className="relative w-[372px] h-[372px] rounded-full overflow-hidden">
            <Image
              src="/profile.png"
              alt="Shahar Assenheim"
              fill
              className="object-cover object-top"
              priority
            />
            {/* Fade bottom edge into page background */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent" />
          </div>
        </motion.div>

        {/* ── Right: bio content ── */}
        <motion.div
          ref={rightRef}
          className="space-y-6"
          variants={stagger}
          initial="hidden"
          animate={rightInView ? "show" : "hidden"}
        >
          {/* Name + typewriter */}
          <div>
            <motion.h1
              variants={fadeUp}
              className="font-[family-name:var(--font-syne)] text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-3"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personal.name}</span>
            </motion.h1>

            <motion.div variants={fadeUp} className="flex items-center py-1 overflow-visible">
              <span className="font-[family-name:var(--font-syne)] text-lg md:text-xl font-semibold text-[var(--text-muted)]">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="ml-0.5 inline-block w-[2px] h-5 bg-indigo-400 align-middle rounded-full"
                />
              </span>
            </motion.div>
          </div>

          {/* Bio */}
          <motion.p
            variants={fadeUp}
            className="text-[var(--text-muted)] text-base md:text-lg leading-relaxed max-w-lg"
          >
            {personal.bio}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="flex gap-8 pt-1"
          >
            {stats.map((s, i) => (
              <StatItem key={s.label} value={s.value} label={s.label} delay={0.6 + i * 0.1} />
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
            <motion.a
              href="#experience"
              className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-500/25"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              My Work →
            </motion.a>
            <motion.a
              href="/Shahar_Assenheim_CV.pdf"
              download
              className="px-6 py-2.5 rounded-full border border-[var(--border)] text-[var(--text)] hover:border-indigo-500 hover:text-indigo-400 font-semibold text-sm transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Download CV
            </motion.a>
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#experience"
        aria-label="Scroll down"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[var(--text-muted)] hover:text-indigo-400 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.6, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
        }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
