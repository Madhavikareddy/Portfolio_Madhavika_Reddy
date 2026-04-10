"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Eye } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Dr. Sola — Cardiology Clinic",
    subtitle: "Live Production Website",
    description:
      "Designed and developed a professional website for a renowned cardiologist and former Cleveland Clinic faculty member. The site establishes trust, communicates expertise, and provides a seamless patient-friendly experience.",
    url: "https://drsola.health",
    role: "Product Designer & Frontend Developer",
    tools: ["Figma", "HTML", "Tailwind CSS", "Responsive Design"],
    impact: "Built trust through premium healthcare UX — clarity, accessibility, and credibility at every touchpoint.",
    focus: "Trust, Clarity, Patient-Friendly UX",
    color: "#ef4444",
  },
  {
    title: "IRCTC Redesign",
    subtitle: "UI/UX Case Study",
    description:
      "A complete UX overhaul of India's largest railway booking platform. Reimagined the mobile experience to be modern, intuitive, and clutter-free — transforming a notoriously complex system into something people actually enjoy using.",
    url: "https://irctc-redesign.vercel.app/",
    role: "UX Designer & Researcher",
    tools: ["Figma", "User Research", "Prototyping", "Next.js"],
    impact: "Simplified India's most complex booking experience — reduced cognitive load and modernized the interface.",
    focus: "UX Improvement, Simplification, Modern Design",
    color: "#3b82f6",
  },
  {
    title: "CareCircle",
    subtitle: "Healthcare App",
    description:
      "Designed and developed a healthcare-focused application prioritizing usability and accessibility. The app enables seamless health management with a clean, compassionate interface.",
    url: "https://carecircle-liart.vercel.app/",
    role: "Product Designer & Developer",
    tools: ["Figma", "React", "TypeScript", "Tailwind CSS"],
    impact: "Created an accessible healthcare experience that puts patients first — with intuitive navigation and clear information hierarchy.",
    focus: "Usability, Accessibility, Healthcare UX",
    color: "#10b981",
  },
  {
    title: "Brand Identity Showcase",
    subtitle: "Branding & Visual Identity",
    description:
      "A comprehensive brand identity project showcasing logo design, typography systems, color palettes, and visual identity guidelines. Demonstrates end-to-end branding capability from concept to final deliverable.",
    url: "https://brandidentity-vael.vercel.app/",
    role: "Brand Designer & Visual Identity Specialist",
    tools: ["Figma", "Typography", "Color Theory"],
    impact: "Delivered cohesive brand systems that communicate values visually — from logomark to full identity guidelines.",
    focus: "Branding, Logo Design, Visual Identity",
    color: "#a855f7",
  },
  {
    title: "AI UX Copilot",
    subtitle: "AI-Powered Design Assistant",
    description:
      "An intelligent AI-powered design assistant that streamlines the UX design workflow. Leverages artificial intelligence to generate design suggestions, automate repetitive tasks, and enhance the creative process for designers.",
    url: "https://ai-ux-copilot.vercel.app/",
    role: "Product Designer & AI Integration Developer",
    tools: ["Figma", "React", "Next.js", "AI/ML"],
    impact: "Accelerated design workflows through AI automation — reducing time spent on repetitive tasks and enhancing creative decision-making.",
    focus: "AI Integration, Design Automation, UX Enhancement",
    color: "#f59e0b",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Projects"
          title="Selected work"
          description="Case studies from real-world projects — designed with intention, built with precision."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
              onClick={() => setSelected(i)}
            >
              <div
                className="relative rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-xl gradient-border"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                {/* Project color accent bar */}
                <div
                  className="h-1 w-full transition-all duration-500 group-hover:h-1.5"
                  style={{ background: project.color }}
                />

                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span
                        className="text-xs font-semibold tracking-wider uppercase"
                        style={{ color: project.color }}
                      >
                        {project.subtitle}
                      </span>
                      <h3
                        className="text-xl md:text-2xl font-bold mt-1"
                        style={{ color: "var(--foreground)" }}
                      >
                        {project.title}
                      </h3>
                    </div>
                    <div
                      className="p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                      style={{ background: "var(--card-hover)" }}
                    >
                      <Eye size={16} style={{ color: "var(--muted)" }} />
                    </div>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-5 line-clamp-3"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md text-xs font-medium"
                        style={{
                          background: "var(--card-hover)",
                          color: "var(--muted)",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-2 text-sm font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    View Case Study
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded project modal */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelected(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl p-6 md:p-8"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full transition-colors"
                style={{ background: "var(--card-hover)", color: "var(--muted)" }}
              >
                <X size={18} />
              </button>

              <div
                className="h-1 w-16 rounded-full mb-6"
                style={{ background: projects[selected].color }}
              />

              <span
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: projects[selected].color }}
              >
                {projects[selected].subtitle}
              </span>

              <h3
                className="text-2xl md:text-3xl font-bold mt-2 mb-4"
                style={{ color: "var(--foreground)" }}
              >
                {projects[selected].title}
              </h3>

              <p
                className="leading-relaxed mb-6"
                style={{ color: "var(--muted)" }}
              >
                {projects[selected].description}
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>
                    Role
                  </span>
                  <p className="mt-1 font-medium" style={{ color: "var(--foreground)" }}>
                    {projects[selected].role}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>
                    Focus
                  </span>
                  <p className="mt-1 font-medium" style={{ color: "var(--foreground)" }}>
                    {projects[selected].focus}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>
                    Impact
                  </span>
                  <p className="mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>
                    {projects[selected].impact}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {projects[selected].tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium"
                    style={{
                      background: "var(--card-hover)",
                      color: "var(--muted)",
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <a
                href={projects[selected].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${projects[selected].color}, var(--gradient-end))`,
                }}
              >
                Visit Live Project
                <ExternalLink size={14} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ArrowUpRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}
