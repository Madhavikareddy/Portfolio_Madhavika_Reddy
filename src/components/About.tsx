"use client";

import { motion } from "framer-motion";
import { Palette, Code2, Cpu } from "lucide-react";
import SectionHeading from "./SectionHeading";

const highlights = [
  {
    icon: Palette,
    title: "Design-Led Thinking",
    description:
      "I approach every project with a design-first mindset — research, wireframes, and high-fidelity prototypes in Figma before a single line of code.",
  },
  {
    icon: Code2,
    title: "Code That Ships",
    description:
      "I don't just design — I build. Windsurf is my IDE of choice, and React, TypeScript, and Tailwind CSS are my daily tools for turning designs into production-ready interfaces.",
  },
  {
    icon: Cpu,
    title: "AI-Augmented Workflow",
    description:
      "I leverage Claude, ChatGPT, and Bolt for AI-assisted development, and UIzard and UXPilot for rapid design exploration — staying ahead of the modern workflow curve.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="About"
          title="Bridging design & development"
          description="I'm a product designer and frontend developer who thrives at the intersection of aesthetics and engineering."
        />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
              <p>
                I&apos;m Madhavika Reddy — a product designer and frontend developer with
                hands-on experience building real-world SaaS products in the fintech space.
                I&apos;ve contributed to design systems, feature development, and user experience
                improvements that serve real users at scale.
              </p>
              <p>
                Currently, I work as a UI/UX Developer and Product Designer at a startup, where
                I&apos;ve built a custom CRM from the ground up, implemented senior-level WordPress
                automations, and worked with Shopify to deliver production-ready e-commerce solutions.
              </p>
              <p>
                I design logos, landing pages, mobile apps, web applications, and complete SaaS
                products — from concept through pixel-perfect implementation. My workflow combines
                Figma, UIzard, and UXPilot for design with React, TypeScript, and Tailwind
                in Windsurf for development — supercharged by Claude, ChatGPT, and Bolt.
              </p>
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="grid grid-cols-3 gap-4 mt-8"
            >
              {[
                { value: "4+", label: "Projects Shipped" },
                { value: "2+", label: "Domains Explored" },
                { value: "10+", label: "Skills Mastered" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 rounded-xl"
                  style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                >
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="group p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex gap-4 items-start">
                  <div
                    className="p-2.5 rounded-xl shrink-0"
                    style={{
                      background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                    }}
                  >
                    <item.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <h3
                      className="font-semibold mb-1"
                      style={{ color: "var(--foreground)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
