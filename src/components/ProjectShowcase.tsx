"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronRight } from "lucide-react";
import { LaptopMockup, PhoneMockup } from "./DeviceMockup";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Dr. Sola Health",
    subtitle: "Live Production Website",
    description:
      "Designed and developed a professional website for a renowned cardiologist and former Cleveland Clinic faculty member. The site establishes trust, communicates expertise, and delivers a seamless patient-friendly experience.",
    url: "https://drsola.health",
    isLive: true,
    role: "Product Designer & Frontend Developer",
    tools: ["Figma", "HTML", "Tailwind CSS", "Responsive Design"],
    impact:
      "Built trust through premium healthcare UX — clarity, accessibility, and credibility at every touchpoint.",
    focus: "Trust, Clarity, Patient-Friendly UX",
    color: "#ef4444",
    device: "laptop" as const,
    screenshot: "/screenshots/drsola-desktop.png",
    mobileScreenshot: "/screenshots/drsola-mobile.png",
  },
  {
    title: "IRCTC Redesign",
    subtitle: "UI/UX Case Study",
    description:
      "A complete UX overhaul of India's largest railway booking platform. Reimagined the mobile experience to be modern, intuitive, and clutter-free — transforming a notoriously complex system into something people actually enjoy using.",
    url: "https://irctc-redesign.vercel.app/",
    isLive: false,
    role: "UX Designer & Researcher",
    tools: ["Figma", "User Research", "Prototyping", "Next.js"],
    impact:
      "Simplified India's most complex booking experience — reduced cognitive load and modernized the interface.",
    focus: "UX Improvement, Simplification, Modern Design",
    color: "#3b82f6",
    device: "phone" as const,
    screenshot: "/screenshots/irctc-desktop.png",
    mobileScreenshot: "/screenshots/irctc-mobile.png",
  },
  {
    title: "CareCircle",
    subtitle: "Healthcare App",
    description:
      "Designed and developed a healthcare-focused application prioritizing usability and accessibility. The app enables seamless health management with a clean, compassionate interface.",
    url: "https://carecircle-liart.vercel.app/",
    isLive: false,
    role: "Product Designer & Developer",
    tools: ["Figma", "React", "TypeScript", "Tailwind CSS"],
    impact:
      "Created an accessible healthcare experience that puts patients first — intuitive navigation and clear information hierarchy.",
    focus: "Usability, Accessibility, Healthcare UX",
    color: "#10b981",
    device: "combo" as const,
    screenshot: "/screenshots/carecircle-dashboard.png",
    mobileScreenshot: "/screenshots/carecircle-mobile.png",
  },
  {
    title: "Brand Identity Showcase",
    subtitle: "Branding & Visual Identity",
    description:
      "A comprehensive brand identity project showcasing logo design, typography systems, color palettes, and visual identity guidelines. Demonstrates end-to-end branding capability from concept to final deliverable.",
    url: "https://brandidentity-vael.vercel.app/",
    isLive: false,
    role: "Brand Designer & Visual Identity Specialist",
    tools: ["Figma", "Typography", "Color Theory"],
    impact:
      "Delivered cohesive brand systems that communicate values visually — from logomark to full identity guidelines.",
    focus: "Branding, Logo Design, Visual Identity",
    color: "#a855f7",
    device: "laptop" as const,
    screenshot: "/screenshots/brandidentity-desktop.png",
    mobileScreenshot: "/screenshots/brandidentity-mobile.png",
  },
  {
    title: "AI UX Copilot",
    subtitle: "AI-Powered Design Assistant",
    description:
      "An intelligent AI-powered design assistant that streamlines the UX design workflow. Leverages artificial intelligence to generate design suggestions, automate repetitive tasks, and enhance the creative process for designers.",
    url: "https://ai-ux-copilot.vercel.app/",
    isLive: false,
    role: "Product Designer & AI Integration Developer",
    tools: ["Figma", "React", "Next.js", "AI/ML"],
    impact:
      "Accelerated design workflows through AI automation — reducing time spent on repetitive tasks and enhancing creative decision-making.",
    focus: "AI Integration, Design Automation, UX Enhancement",
    color: "#f59e0b",
    device: "laptop" as const,
    screenshot: "/screenshots/aiuxcopilot-desktop.png",
    mobileScreenshot: "/screenshots/aiuxcopilot-mobile.png",
  },
];

export default function ProjectShowcase() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Projects"
          title="Selected work"
          description="Case studies from real-world projects — designed with intention, built with precision."
        />
      </div>

      <div className="space-y-32 md:space-y-40">
        {projects.map((project, i) => {
          const isReversed = i % 2 !== 0;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Glow behind device */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-10 pointer-events-none"
                style={{ background: project.color }}
              />

              <div
                className={`max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isReversed ? "lg:direction-rtl" : ""
                }`}
              >
                {/* Device mockup */}
                <motion.div
                  initial={{ opacity: 0, x: isReversed ? 60 : -60, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="relative" style={{ perspective: "1200px" }}>
                    {/* Floating shadow */}
                    <div
                      className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-12 rounded-full blur-3xl opacity-25 pointer-events-none"
                      style={{ background: project.color }}
                    />

                    {project.device === "phone" ? (
                      <div
                        className="flex justify-center items-end gap-6 md:gap-8"
                        style={{ perspective: "800px" }}
                      >
                        <motion.div
                          initial={{ rotateY: 8 }}
                          whileHover={{ y: -12, rotateY: 0 }}
                          transition={{ type: "spring", stiffness: 120, damping: 14 }}
                          style={{ transformStyle: "preserve-3d" }}
                        >
                          <PhoneMockup url={project.url} title={project.title} screenshotUrl={project.mobileScreenshot} accentColor={project.color} />
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: 30, rotateY: -12 }}
                          whileInView={{ opacity: 1, x: 0, rotateY: -8 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5, duration: 0.7 }}
                          whileHover={{ y: -12, rotateY: 0 }}
                          style={{ transformStyle: "preserve-3d" }}
                          className="hidden sm:block"
                        >
                          <div style={{ transform: "scale(0.88)", transformOrigin: "bottom center" }}>
                            <PhoneMockup url={project.url} title={`${project.title} alt`} screenshotUrl={project.mobileScreenshot} accentColor={project.color} />
                          </div>
                        </motion.div>
                      </div>
                    ) : project.device === "combo" ? (
                      <div
                        className="relative"
                        style={{ perspective: "1200px" }}
                      >
                        {/* Laptop — full width, dominant */}
                        <motion.div
                          initial={{ rotateX: 4, rotateY: 6 }}
                          whileHover={{ rotateX: 0, rotateY: 0, y: -12 }}
                          transition={{ type: "spring", stiffness: 100, damping: 14 }}
                          style={{ transformStyle: "preserve-3d" }}
                          className="w-full max-w-[750px] mx-auto"
                        >
                          <LaptopMockup url={project.url} title={project.title} screenshotUrl={project.screenshot} accentColor={project.color} />
                        </motion.div>
                        {/* Phone — small, overlapping bottom-right */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5, duration: 0.7 }}
                          whileHover={{ y: -8 }}
                          className="absolute -bottom-4 right-[-24px] sm:right-0 hidden sm:block"
                        >
                          <div style={{ transform: "scale(0.48)", transformOrigin: "bottom right" }}>
                            <PhoneMockup url={project.url} title={project.title} screenshotUrl={project.mobileScreenshot} accentColor={project.color} />
                          </div>
                        </motion.div>
                      </div>
                    ) : (
                      <motion.div
                        initial={{ rotateX: 4, rotateY: isReversed ? -6 : 6 }}
                        whileHover={{ rotateX: 0, rotateY: 0, y: -12 }}
                        transition={{ type: "spring", stiffness: 100, damping: 14 }}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <LaptopMockup url={project.url} title={project.title} screenshotUrl={project.screenshot} accentColor={project.color} />
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* Info */}
                <motion.div
                  initial={{ opacity: 0, x: isReversed ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`${isReversed ? "lg:order-1 lg:text-right" : "lg:order-2"}`}
                  style={{ direction: "ltr" }}
                >
                  <span
                    className="inline-block text-xs font-bold tracking-widest uppercase mb-3"
                    style={{ color: project.color }}
                  >
                    {project.subtitle}
                  </span>

                  <h3
                    className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
                    style={{ color: "var(--foreground)" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-base leading-relaxed mb-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>

                  <div className={`flex flex-wrap gap-2 mb-6 ${isReversed ? "lg:justify-end" : ""}`}>
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium"
                        style={{
                          background: "var(--card)",
                          color: "var(--muted)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className={`flex gap-3 ${isReversed ? "lg:justify-end" : ""}`}>
                    <button
                      onClick={() => setExpanded(i)}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
                      style={{
                        background: "var(--card)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      View Details
                      <ChevronRight
                        size={14}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${project.color}, var(--gradient-end))`,
                      }}
                    >
                      {project.isLive ? "Live Site" : "View Project"}
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded detail modal */}
      <AnimatePresence>
        {expanded !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setExpanded(null)}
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
                onClick={() => setExpanded(null)}
                className="absolute top-4 right-4 p-2 rounded-full transition-colors"
                style={{ background: "var(--card-hover)", color: "var(--muted)" }}
              >
                <X size={18} />
              </button>

              <div
                className="h-1 w-16 rounded-full mb-6"
                style={{ background: projects[expanded].color }}
              />

              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: projects[expanded].color }}
              >
                {projects[expanded].subtitle}
              </span>

              <h3
                className="text-2xl md:text-3xl font-bold mt-2 mb-4"
                style={{ color: "var(--foreground)" }}
              >
                {projects[expanded].title}
              </h3>

              <p className="leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
                {projects[expanded].description}
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    Role
                  </span>
                  <p className="mt-1 font-medium" style={{ color: "var(--foreground)" }}>
                    {projects[expanded].role}
                  </p>
                </div>
                <div>
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    Focus
                  </span>
                  <p className="mt-1 font-medium" style={{ color: "var(--foreground)" }}>
                    {projects[expanded].focus}
                  </p>
                </div>
                <div>
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    Impact
                  </span>
                  <p className="mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>
                    {projects[expanded].impact}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {projects[expanded].tools.map((tool) => (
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
                href={projects[expanded].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${projects[expanded].color}, var(--gradient-end))`,
                }}
              >
                {projects[expanded].isLive ? "Visit Live Site" : "View Project"}
                <ExternalLink size={14} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
