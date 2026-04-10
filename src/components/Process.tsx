"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Layers, Code2, RefreshCw } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: Search,
    title: "Research",
    description: "Understand users, business goals, and constraints through interviews, audits, and competitive analysis.",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Wireframes and high-fidelity mockups in Figma — iterating on layout, hierarchy, and visual language.",
  },
  {
    icon: Layers,
    title: "Prototype",
    description: "Interactive prototypes to validate flows, test assumptions, and gather feedback before code.",
  },
  {
    icon: Code2,
    title: "Build",
    description: "Clean, performant frontend code with React, TypeScript, and Tailwind — pixel-perfect implementation.",
  },
  {
    icon: RefreshCw,
    title: "Iterate",
    description: "Measure, learn, and refine. Ship fast, gather data, and continuously improve the experience.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Process"
          title="How I work"
          description="A structured yet flexible approach — from understanding the problem to shipping the solution."
        />

        <div className="relative">
          {/* Connection line */}
          <div
            className="absolute top-1/2 left-0 right-0 h-px hidden lg:block"
            style={{ background: "var(--border)" }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                <div
                  className="p-6 rounded-2xl text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-lg h-full"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="relative inline-flex mb-4">
                    <div
                      className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                      }}
                    >
                      <step.icon size={22} className="text-white" />
                    </div>
                    <span
                      className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                      style={{
                        background: "var(--accent)",
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>

                  <h3
                    className="font-bold mb-2"
                    style={{ color: "var(--foreground)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
