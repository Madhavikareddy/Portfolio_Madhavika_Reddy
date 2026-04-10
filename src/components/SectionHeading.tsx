"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-16 md:mb-20"
    >
      <span className="inline-block text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg max-w-2xl" style={{ color: "var(--muted)" }}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
