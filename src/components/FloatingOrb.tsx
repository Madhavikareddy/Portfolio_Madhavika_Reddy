"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function FloatingOrb() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawY = useTransform(scrollYProgress, [0, 1], [40, 600]);
  const y = useSpring(rawY, { stiffness: 30, damping: 12, mass: 2 });

  const rawX = useTransform(
    scrollYProgress,
    [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1],
    [0, 30, -20, 40, -30, 25, -35, 20, 0]
  );
  const x = useSpring(rawX, { stiffness: 40, damping: 18 });

  const scale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0.8, 1.4, 0.9, 1.3, 0.8]);
  const springScale = useSpring(scale, { stiffness: 60, damping: 18 });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const opacity = useTransform(scrollYProgress, [0, 0.03, 0.92, 1], [0, 0.8, 0.8, 0]);

  if (!mounted) return null;

  return (
    <div className="fixed top-0 right-6 md:right-12 lg:right-20 z-30 pointer-events-none hidden lg:block">
      <motion.div
        style={{ y, x, scale: springScale, rotate, opacity }}
        className="relative"
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute -inset-4 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Main orb */}
        <div
          className="w-4 h-4 rounded-full relative z-10"
          style={{
            background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
            boxShadow:
              "0 0 20px 6px rgba(99, 102, 241, 0.35), 0 0 50px 14px rgba(168, 85, 247, 0.15)",
          }}
        />
        {/* Inner shine */}
        <div
          className="absolute top-0.5 left-0.5 w-2 h-2 rounded-full z-20"
          style={{ background: "rgba(255,255,255,0.4)" }}
        />
      </motion.div>
    </div>
  );
}
