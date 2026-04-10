"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    title: "Design",
    skills: [
      "UI/UX Design",
      "User Research",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Brand Identity",
      "Logo Design",
      "Visual Design",
      "Mobile App Design",
      "UIzard",
      "UXPilot",
      "Landing Pages",
    ],
  },
  {
    title: "Development",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML/CSS",
      "JavaScript",
      "Responsive Design",
      "WordPress",
      "Shopify",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Figma",
      "Windsurf IDE",
      "Git / GitHub",
      "Vercel",
      "Firebase",
      "Framer",
      "ChatGPT",
      "Claude AI",
      "Bolt",
      "Lovable AI",
      "Chrome DevTools",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Skills"
          title="Tools of the trade"
          description="A versatile toolkit spanning design, development, and modern platforms."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 md:p-8 rounded-2xl"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <h3
                className="text-lg font-bold mb-6 pb-4"
                style={{
                  color: "var(--foreground)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.02 * j, duration: 0.3 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium cursor-default transition-colors duration-200"
                    style={{
                      background: "var(--card-hover)",
                      color: "var(--muted)",
                      border: "1px solid transparent",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.borderColor = "var(--accent)";
                      (e.target as HTMLElement).style.color = "var(--accent)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.borderColor = "transparent";
                      (e.target as HTMLElement).style.color = "var(--muted)";
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
