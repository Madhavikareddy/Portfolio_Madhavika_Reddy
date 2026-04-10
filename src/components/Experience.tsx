"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const experiences = [
  {
    role: "UI/UX Developer & Product Designer",
    company: "Startup (Current)",
    period: "Present",
    type: "Full-time",
    domain: "CRM Systems / E-Commerce / Automation",
    contributions: [
      "Built a custom personal CRM for the company from scratch — end-to-end design and development",
      "Created senior-level WordPress automations, streamlining business workflows",
      "Designed and developed Shopify e-commerce solutions for production environments",
      "Owned the full product design lifecycle — from research through high-fidelity prototyping",
      "Implemented responsive, accessible frontends using modern web technologies",
    ],
  },
  {
    role: "Product Designer / Frontend Developer",
    company: "Fintech SaaS Product",
    period: "Previous",
    type: "Internship",
    domain: "Fintech / SaaS",
    contributions: [
      "Contributed to real-world SaaS product features used by actual customers",
      "Collaborated with cross-functional teams on design and frontend development",
      "Focused on usability, scalability, and delightful user experiences",
      "Worked within production design systems and component libraries",
      "Applied user research insights to improve conversion flows and reduce friction",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Experience"
          title="Where I've made impact"
          description="Real-world product experience across design and engineering — not just coursework."
        />

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-[19px] top-0 bottom-0 w-px hidden md:block"
            style={{ background: "var(--border)" }}
          />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative md:pl-14"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-2.5 top-7 w-4 h-4 rounded-full hidden md:block z-10"
                  style={{
                    background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                    boxShadow: "0 0 0 4px var(--background)",
                  }}
                />

                <div
                  className="group p-6 md:p-8 rounded-2xl transition-all duration-300 hover:scale-[1.01] glow gradient-border"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <h3
                        className="text-xl font-bold mb-1"
                        style={{ color: "var(--foreground)" }}
                      >
                        {exp.role}
                      </h3>
                      <p className="font-medium" style={{ color: "var(--accent)" }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "var(--card-hover)",
                          color: "var(--muted)",
                        }}
                      >
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "var(--card-hover)",
                          color: "var(--muted)",
                        }}
                      >
                        <Briefcase size={12} />
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-5"
                    style={{
                      background: "rgba(99, 102, 241, 0.1)",
                      color: "var(--accent)",
                    }}
                  >
                    {exp.domain}
                  </span>

                  <ul className="space-y-3">
                    {exp.contributions.map((c, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 mt-0.5"
                          style={{ color: "var(--accent)" }}
                        />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
