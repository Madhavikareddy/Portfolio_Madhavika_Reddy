"use client";

export default function Footer() {
  return (
    <footer
      className="py-8 border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          &copy; {new Date().getFullYear()} Madhavika Reddy. Designed & built with intention.
        </p>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Built with Next.js, Tailwind CSS & Framer Motion
        </p>
      </div>
    </footer>
  );
}
