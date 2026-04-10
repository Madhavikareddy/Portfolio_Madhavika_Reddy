"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Brand Identity & Logo Design",
    description:
      "Crafting memorable visual identities that resonate with your audience.",
    gradient: "linear-gradient(135deg, #c084fc, #e879f9)",
  },
  {
    title: "Website & Landing Page UI/UX",
    description:
      "Designing intuitive, engaging, and conversion-focused digital experiences.",
    gradient: "linear-gradient(135deg, #818cf8, #6366f1)",
  },
  {
    title: "Wireframing & Information Architecture",
    description:
      "Structuring ideas into clear, user-friendly flows.",
    gradient: "linear-gradient(135deg, #fb923c, #f97316)",
  },
  {
    title: "Interactive Prototyping",
    description:
      "Bringing concepts to life with realistic, testable prototypes.",
    gradient: "linear-gradient(135deg, #f472b6, #ec4899)",
  },
  {
    title: "Mobile App UI/UX Design",
    description:
      "Creating seamless and visually appealing app experiences.",
    gradient: "linear-gradient(135deg, #7c3aed, #6366f1)",
  },
  {
    title: "AI-Assisted Development",
    description:
      "Accelerating design and development with cutting-edge AI tools.",
    gradient: "linear-gradient(135deg, #34d399, #6ee7b7)",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Services"
          title="What I Can Help With"
          description="From brand foundations to polished product experiences — shaped with craft and velocity."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group relative p-6 md:p-8 rounded-2xl cursor-default transition-shadow duration-300 hover:shadow-lg"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Colored icon dot */}
              <div
                className="w-10 h-10 rounded-xl mb-5 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: service.gradient }}
              >
                <div
                  className="w-4 h-4 rounded-sm"
                  style={{ background: "rgba(255,255,255,0.5)" }}
                />
              </div>

              <h3
                className="text-base md:text-lg font-bold mb-2 leading-snug"
                style={{ color: "var(--foreground)" }}
              >
                {service.title}
              </h3>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {service.description}
              </p>

              {/* Subtle gradient glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: service.gradient,
                  opacity: 0,
                  filter: "blur(40px)",
                  zIndex: -1,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
