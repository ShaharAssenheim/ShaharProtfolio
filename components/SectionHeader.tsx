import { motion } from "framer-motion";

interface Props {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({ label, title, subtitle, align = "left" }: Props) {
  const center = align === "center";

  return (
    <div className={`mb-8 md:mb-12 ${center ? "text-center" : ""}`}>
      <motion.p
        className="font-mono text-indigo-400 text-sm tracking-[0.2em] uppercase mb-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {label}
      </motion.p>

      <motion.h2
        className="font-[family-name:var(--font-syne)] text-4xl md:text-5xl font-bold text-[var(--text)]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          className={`text-[var(--text-muted)] text-lg mt-4 ${center ? "max-w-lg mx-auto" : "max-w-xl"}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
