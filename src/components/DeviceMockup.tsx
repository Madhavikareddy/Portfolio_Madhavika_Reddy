"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* ── Screen content: shows image if available, else gradient placeholder ── */
function ScreenContent({
  imgSrc,
  title,
  accentColor,
}: {
  imgSrc: string | undefined;
  title: string;
  accentColor?: string;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    imgSrc ? "loading" : "error"
  );

  const accent = accentColor || "#6366f1";

  return (
    <>
      {/* Always render gradient placeholder behind */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
        style={{
          background: `linear-gradient(135deg, ${accent}18 0%, ${accent}08 50%, ${accent}14 100%)`,
          opacity: status === "loaded" ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      >
        {status === "loading" && (
          <div className="shimmer absolute inset-0 rounded" />
        )}
        <span
          className="text-sm font-semibold tracking-wide"
          style={{ color: accent }}
        >
          {title}
        </span>
      </div>

      {/* Image on top */}
      {imgSrc && status !== "error" && (
        <img
          src={imgSrc}
          alt={title}
          className="absolute top-0 left-0 w-full h-full object-fill"
          style={{
            opacity: status === "loaded" ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
          loading="lazy"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </>
  );
}

/* ═══════════════════════════  LAPTOP  ═══════════════════════════ */

interface LaptopMockupProps {
  url: string;
  title: string;
  screenshotUrl?: string;
  accentColor?: string;
}

export function LaptopMockup({ url, title, screenshotUrl, accentColor }: LaptopMockupProps) {
  return (
    <div className="laptop-mockup w-full max-w-[800px] mx-auto">
      {/* Screen housing */}
      <div
        className="relative mx-auto rounded-[12px] overflow-hidden"
        style={{
          background: "#0a0a0a",
          padding: "8px 8px 0 8px",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px -10px rgba(0,0,0,0.5), 0 0 1px 0 rgba(255,255,255,0.1) inset",
        }}
      >
        {/* Camera notch */}
        <div className="flex justify-center mb-1">
          <div
            className="w-3 h-3 rounded-full"
            style={{
              background: "#1a1a1a",
              boxShadow: "0 0 0 1px #333 inset, 0 0 2px 1px rgba(0,0,0,0.5)",
            }}
          />
        </div>

        {/* Screen bezel */}
        <div className="flex flex-col overflow-hidden rounded-[4px]">
          {/* Browser top bar */}
          <div
            className="flex items-center gap-2 px-3 py-1.5 shrink-0 relative z-10"
            style={{
              background: "#f1f1f1",
              borderBottom: "1px solid #ddd",
            }}
          >
            <div className="flex gap-[5px]">
              <div className="w-[10px] h-[10px] rounded-full" style={{ background: "#ff5f57" }} />
              <div className="w-[10px] h-[10px] rounded-full" style={{ background: "#febc2e" }} />
              <div className="w-[10px] h-[10px] rounded-full" style={{ background: "#28c840" }} />
            </div>
            <div className="flex-1 flex justify-center">
              <div
                className="px-4 py-[3px] rounded-md text-[9px] font-medium truncate max-w-[260px]"
                style={{ background: "#fff", color: "#666", border: "1px solid #e0e0e0" }}
              >
                {url.replace("https://", "")}
              </div>
            </div>
            <div className="w-[52px]" />
          </div>

          {/* Website screenshot — exact 16:10 ratio, no cropping */}
          <div
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: "16 / 10", background: "#fff" }}
          >
            <ScreenContent imgSrc={screenshotUrl} title={title} accentColor={accentColor} />
          </div>
        </div>
      </div>

      {/* Bottom chin */}
      <div className="relative mx-auto">
        <div
          className="h-[6px] mx-auto rounded-b-[4px]"
          style={{
            width: "calc(100% - 16px)",
            background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.05)",
          }}
        />
        {/* Hinge */}
        <div
          className="h-[3px] mx-auto"
          style={{
            width: "calc(100% + 16px)",
            marginLeft: "-8px",
            background: "linear-gradient(180deg, #3a3a3a 0%, #1a1a1a 60%, #0d0d0d 100%)",
            borderRadius: "0 0 4px 4px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
          }}
        />
        {/* Base */}
        <div
          className="h-[2px] mx-auto"
          style={{
            width: "calc(100% + 40px)",
            marginLeft: "-20px",
            background: "linear-gradient(90deg, transparent 0%, #444 15%, #555 50%, #444 85%, transparent 100%)",
            borderRadius: "0 0 8px 8px",
          }}
        />
      </div>
    </div>
  );
}

/* ═══════════════════════════  PHONE  ═══════════════════════════ */

interface PhoneMockupProps {
  url: string;
  title: string;
  screenshotUrl?: string;
  accentColor?: string;
}

export function PhoneMockup({ url, title, screenshotUrl, accentColor }: PhoneMockupProps) {
  return (
    <div
      className="phone-mockup relative mx-auto"
      style={{
        width: "260px",
        borderRadius: "40px",
        background: "#0a0a0a",
        padding: "10px",
        boxShadow:
          "0 0 0 1px rgba(255,255,255,0.1), 0 30px 60px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06) inset",
      }}
    >
      {/* Dynamic Island */}
      <div
        className="absolute top-[14px] left-1/2 -translate-x-1/2 z-20 flex items-center justify-center"
        style={{
          width: "90px",
          height: "24px",
          background: "#000",
          borderRadius: "20px",
        }}
      >
        <div
          className="w-[8px] h-[8px] rounded-full"
          style={{ background: "#1a1a2e", boxShadow: "0 0 3px 1px rgba(50,50,80,0.3) inset" }}
        />
      </div>

      {/* Side buttons */}
      <div
        className="absolute -left-[2px] top-[80px] w-[2px] h-[24px] rounded-l-sm"
        style={{ background: "#333" }}
      />
      <div
        className="absolute -left-[2px] top-[120px] w-[2px] h-[40px] rounded-l-sm"
        style={{ background: "#333" }}
      />
      <div
        className="absolute -left-[2px] top-[168px] w-[2px] h-[40px] rounded-l-sm"
        style={{ background: "#333" }}
      />
      <div
        className="absolute -right-[2px] top-[110px] w-[2px] h-[50px] rounded-r-sm"
        style={{ background: "#333" }}
      />

      {/* Screen */}
      <div
        className="relative overflow-hidden"
        style={{
          borderRadius: "30px",
          aspectRatio: "393 / 852",
          background: "#fff",
        }}
      >
        <ScreenContent imgSrc={screenshotUrl} title={title} accentColor={accentColor} />
      </div>

      {/* Home indicator */}
      <div className="flex justify-center mt-[6px] mb-[2px]">
        <div
          className="rounded-full"
          style={{
            width: "100px",
            height: "4px",
            background: "#444",
          }}
        />
      </div>
    </div>
  );
}

interface DeviceShowcaseProps {
  laptopUrl?: string;
  phoneUrl?: string;
  title: string;
}

export function DeviceShowcase({ laptopUrl, phoneUrl, title }: DeviceShowcaseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="flex items-end justify-center gap-6 md:gap-8">
        {laptopUrl && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 max-w-2xl"
          >
            <LaptopMockup url={laptopUrl} title={title} />
          </motion.div>
        )}
        {phoneUrl && (
          <motion.div
            initial={{ opacity: 0, x: 30, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="shrink-0 hidden md:block"
          >
            <PhoneMockup url={phoneUrl} title={title} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
