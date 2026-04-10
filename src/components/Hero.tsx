"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* ── Animated aurora / mesh gradient background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hero-aurora" />
      </div>

      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      {/* Noise texture overlay */}
      <div className="noise absolute inset-0 pointer-events-none" />


      {/* ── Main content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-28 md:py-36 lg:py-40">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          {/* Status badge */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "#22c55e" }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ background: "#22c55e" }}
              />
            </span>
            <span
              className="text-xs font-medium tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
            >
              Available for work
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold tracking-[-0.03em] leading-[1.05] mb-6"
            style={{ color: "var(--foreground)" }}
          >
            Crafting digital
            <br />
            experiences that
            <br />
            <span className="gradient-text">feel effortless</span>
            <span style={{ color: "var(--accent)" }}>.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            I&apos;m <strong style={{ color: "var(--foreground)", fontWeight: 600 }}>Madhavika Reddy</strong> — product designer &amp; frontend
            developer turning complex problems into elegant, user-first
            interfaces. From healthcare to fintech, I design systems people trust.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="hero-cta group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04] hover:shadow-2xl"
              style={{
                background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
                boxShadow: "0 8px 30px -6px var(--gradient-start)",
              }}
            >
              View My Work
              <ArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-[1.04]"
              style={{
                border: "1px solid var(--border)",
                color: "var(--foreground)",
                background: "var(--card)",
              }}
            >
              Let&apos;s Talk
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 rounded-full flex items-start justify-center p-1"
          style={{ border: "2px solid var(--border)" }}
        >
          <motion.div
            className="w-1 h-2 rounded-full"
            style={{ background: "var(--accent)" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
