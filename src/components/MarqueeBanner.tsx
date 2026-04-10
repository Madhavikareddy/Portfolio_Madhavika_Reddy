"use client";

import { motion } from "framer-motion";

const items = [
  "UI/UX Design",
  "React",
  "Figma",
  "TypeScript",
  "Tailwind CSS",
  "Windsurf",
  "Next.js",
  "Brand Identity",
  "Prototyping",
  "Claude AI",
  "WordPress",
  "Shopify",
  "UIzard",
  "UXPilot",
  "Framer Motion",
  "Bolt",
];

export default function MarqueeBanner() {
  const doubled = [...items, ...items];

  return (
    <div className="py-12 md:py-16 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee whitespace-nowrap">
            {doubled.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium shrink-0"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--accent)" }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Second row going opposite direction */}
        <div className="flex overflow-hidden mt-4">
          <div
            className="flex gap-4 whitespace-nowrap"
            style={{
              animation: "marquee 30s linear infinite reverse",
            }}
          >
            {[...doubled].reverse().map((item, i) => (
              <span
                key={`${item}-rev-${i}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium shrink-0"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--gradient-end)" }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
