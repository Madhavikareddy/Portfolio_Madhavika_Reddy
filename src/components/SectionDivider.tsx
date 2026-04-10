"use client";

import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-6xl mx-auto px-6"
    >
      <div
        className="h-px w-full"
        style={{ background: "var(--border)" }}
      />
    </motion.div>
  );
}
