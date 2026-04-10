"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/*
  A fixed-position gradient orb that travels across the entire viewport
  as the user scrolls — zigzagging left ↔ right, scaling up/down,
  and rotating with spring physics for a bouncy "dropped ball" feel.
*/

export default function ScrollOrb() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check initial dark mode state
    const checkDarkMode = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark" ||
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDarkMode(isDark);
    };

    checkDarkMode();

    // Listen for changes
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches || document.documentElement.getAttribute("data-theme") === "dark");
    };

    mediaQuery.addEventListener("change", handleChange);

    // Also watch for data-theme attribute changes
    const observer = new MutationObserver(() => {
      checkDarkMode();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      observer.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll();

  // ── Vertical path: top → bottom of viewport ──
  // Maps full page scroll (0–1) to viewport-relative Y (vh units via %)
  const rawY = useTransform(
    scrollYProgress,
    [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1],
    [8, 70, 15, 65, 20, 75, 10, 60]
    // zigzag: top → bottom → top → bottom …
  );

  // ── Horizontal path: zigzag left ↔ right ──
  const rawX = useTransform(
    scrollYProgress,
    [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1],
    [78, 15, 72, 25, 68, 12, 80, 45]
    // right → left → right → left …
  );

  // ── Scale: pulse bigger at mid-points, smaller at transitions ──
  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.95, 1],
    [0.6, 1.1, 0.8, 1.2, 0.7, 1.15, 0.85, 1.0, 0.5]
  );

  // ── Rotation for liveliness ──
  const rawRotate = useTransform(scrollYProgress, [0, 1], [0, 720]);

  // ── Opacity: visible throughout, fade at very top/bottom ──
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.03, 0.15, 0.85, 0.97, 1],
    [0, 0.8, 1, 1, 0.8, 0]
  );

  // ── Spring wrappers: the secret sauce for that bouncy physics ──
  const springConfig = { stiffness: 45, damping: 15, mass: 1.5 };
  const y = useSpring(rawY, springConfig);
  const x = useSpring(rawX, springConfig);
  const scale = useSpring(rawScale, { stiffness: 60, damping: 18, mass: 1 });
  const rotate = useSpring(rawRotate, { stiffness: 30, damping: 20 });

  // ── Shadow blur scales with scroll for depth ──
  const shadowScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.5, 1, 0.3]
  );
  const springShadow = useSpring(shadowScale, { stiffness: 60, damping: 20 });

  // Don't render anything in dark mode
  if (isDarkMode) {
    return null;
  }

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[0]"
        style={{
          top: 0,
          left: 0,
          x: useTransform(x, (v) => `${v}vw`),
          y: useTransform(y, (v) => `${v}vh`),
          scale,
          rotate,
          opacity,
          mixBlendMode: "multiply",
        }}
    >
      {/* Main orb */}
      <div className="relative">
        <div
          className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full relative"
          style={{
            background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end), var(--accent))",
          }}
        >
          {/* Glass highlight */}
          <div
            className="absolute inset-[2px] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.45), transparent 55%)",
            }}
          />
        </div>

        {/* Glow ring */}
        <motion.div
          className="absolute inset-[-8px] md:inset-[-12px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--gradient-start), transparent 70%)",
            opacity: useTransform(scale, (v: number) => Math.min(v * 0.25, 0.35)),
            filter: "blur(12px)",
          }}
        />

        {/* Ground shadow (elliptical) */}
        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2"
          style={{
            width: "80%",
            height: "8px",
            borderRadius: "50%",
            background: "var(--gradient-start)",
            filter: "blur(6px)",
            opacity: springShadow,
          }}
        />
      </div>
    </motion.div>
    </>
  );
}
