"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus, X, FileText } from "lucide-react";
import FluidSmoke from "@/components/FluidSmoke";

interface HeroProps {
  name: string;
  displayWord: string;
  headline: string;
  subtext: string;
  resumeUrl?: string;
}

export default function Hero({
  name,
  displayWord,
  headline,
  subtext,
  resumeUrl,
}: HeroProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorX, setCursorX] = useState<number | null>(null);
  const [letterCenters, setLetterCenters] = useState<number[]>([]);

  const heroRef = useRef<HTMLElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const letters = (displayWord || "HARSHIT").toUpperCase().split("");
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Measure horizontal centers of each letter for smooth proximity morphing
  useEffect(() => {
    const updateCenters = () => {
      const centers = letterRefs.current.map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
      setLetterCenters(centers);
    };

    updateCenters();
    window.addEventListener("resize", updateCenters);
    return () => window.removeEventListener("resize", updateCenters);
  }, [displayWord]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    setCursorX(e.clientX);
  }

  function handleMouseLeave() {
    setCursorX(null);
  }

  function getLetterStyle(index: number) {
    if (cursorX === null || letterCenters[index] === undefined) {
      return {
        fontWeight: index === 0 ? 700 : 100,
        opacity: index === 0 ? 1 : 0.25,
        scaleX: index === 0 ? 1.04 : 0.96,
      };
    }

    const dist = Math.abs(cursorX - letterCenters[index]);
    const radius = 260;
    const intensity = Math.max(0, 1 - dist / radius);
    const eased = Math.pow(intensity, 1.35);

    return {
      fontWeight: Math.round(100 + eased * 700),
      opacity: 0.22 + eased * 0.78,
      scaleX: 0.95 + eased * 0.1,
    };
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-14 py-7 bg-[#050505] overflow-hidden"
    >
      {/* WebGL GPU Fluid Smoke Shader */}
      <FluidSmoke />

      {/* Top Bar: Monogram + Menu Pill */}
      <header className="relative z-30 flex items-center justify-between">
        <a
          href="#"
          className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tighter text-white"
        >
          {initials}
        </a>
        <button
          onClick={() => setMenuOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 backdrop-blur-md px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white hover:border-[#e0521f] hover:bg-white/10 transition-all"
        >
          Menu <Plus className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Full-Screen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-xl flex flex-col justify-between p-8 md:p-14"
          >
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                {initials}
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs uppercase tracking-widest text-white hover:border-[#e0521f]"
              >
                Close <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <nav className="flex flex-col gap-5 font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl font-bold">
              {[
                { label: "Home", href: "#" },
                { label: "Philosophy", href: "#philosophy" },
                { label: "Projects", href: "#projects" },
                { label: "Experience", href: "#experience" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-zinc-400 hover:text-[#e0521f] hover:translate-x-4 transition-all w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {name} — Portfolio 2026
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left Eyebrow Subtitle */}
      <div className="relative z-10 mt-6 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-zinc-400">
        {headline}
      </div>

      {/* Center Giant Proximity-Reactive Name */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6 select-none">
        <div className="relative flex items-center justify-center w-full">
          <div className="flex items-center justify-center font-[family-name:var(--font-inter)] text-[17.5vw] md:text-[15.5vw] leading-none tracking-[-0.02em] text-white">
            {letters.map((char, i) => {
              const style = getLetterStyle(i);
              return (
                <span
                  key={`${char}-${i}`}
                  ref={(el) => {
                    letterRefs.current[i] = el;
                  }}
                  style={{
                    fontWeight: style.fontWeight,
                    opacity: style.opacity,
                    transform: `scaleX(${style.scaleX})`,
                    transition:
                      "font-weight 160ms ease-out, opacity 180ms ease-out, transform 180ms ease-out",
                  }}
                  className="inline-block px-[0.25vw] cursor-default will-change-transform"
                >
                  {char}
                </span>
              );
            })}
          </div>

          {/* Tagline Overlaid Directly Across the Middle */}
          <p className="pointer-events-none absolute text-center text-[9px] sm:text-xs md:text-sm uppercase tracking-[0.42em] text-white/90 font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] px-4">
            Crafting Interfaces That People Remember.
          </p>
        </div>
      </div>

      {/* Bottom Row: Subtext Left + Stacked Pills Right */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div className="max-w-sm">
          <p className="text-sm md:text-[15px] text-zinc-300 leading-relaxed">
            {subtext}
          </p>
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e0521f] hover:underline"
            >
              <FileText className="w-3.5 h-3.5" /> View Resume
            </a>
          )}
        </div>

        <div className="flex flex-col items-stretch sm:items-end gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e0521f] text-white px-7 py-3 text-sm font-semibold shadow-[0_0_28px_rgba(224,82,31,0.45)] hover:bg-[#f0622f] transition-all"
          >
            Explore Work <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm text-white px-7 py-3 text-sm font-medium hover:border-white/50 hover:bg-white/10 transition-all"
          >
            Let&apos;s Talk <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Bottom Center Scroll Label */}
      <div className="relative z-10 text-center text-[9px] uppercase tracking-[0.42em] text-zinc-500 pt-2">
        Scroll
      </div>
    </section>
  );
}