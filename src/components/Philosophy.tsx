"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface PhilosophyProps {
  text: string;
  imageUrl?: string;
}

export default function Philosophy({
  text,
  imageUrl = "/philosophy-hands.jpg",
}: PhilosophyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 1. Frame expands from compact centered box -> full screen viewport
  const width = useTransform(scrollYProgress, [0, 0.55], ["58%", "100%"]);
  const height = useTransform(scrollYProgress, [0, 0.55], ["56vh", "100vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.55], ["20px", "0px"]);

  // 2. Giant "THE PHILOSOPHY" title + "SCROLL TO EXPAND" fade out as card opens
  const bigTitleOpacity = useTransform(scrollYProgress, [0.05, 0.35], [1, 0]);
  const bigTitleScale = useTransform(scrollYProgress, [0.05, 0.35], [1, 0.92]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // 3. Small eyebrow + italic quote fade in smoothly once expanded
  const quoteOpacity = useTransform(scrollYProgress, [0.48, 0.72], [0, 1]);
  const quoteY = useTransform(scrollYProgress, [0.48, 0.72], [28, 0]);

  // 4. Slight zoom on the hands painting for cinematic depth
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);

  return (
    <section
      id="philosophy"
      ref={containerRef}
      className="relative h-[240vh] w-full bg-[#050505]"
    >
      {/* Pinned viewport frame */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Expanding Image Frame */}
        <motion.div
          style={{ width, height, borderRadius }}
          className="relative overflow-hidden border border-white/10 shadow-2xl"
        >
          {/* Background Image with deep crimson/ember tint */}
          <motion.img
            src={imageUrl}
            alt="The Philosophy"
            style={{ scale: imgScale }}
            className="h-full w-full object-cover object-center brightness-[0.65] contrast-[1.15] sepia-[0.45] hue-rotate-[-28deg] saturate-[1.8]"
          />

          {/* Dark cinematic vignette overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/75" />

          {/* Initial State: Bold Centered "THE PHILOSOPHY" */}
          <motion.div
            style={{ opacity: bigTitleOpacity, scale: bigTitleScale }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
          >
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-6xl md:text-8xl font-bold uppercase tracking-tight text-white text-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              The Philosophy
            </h2>
          </motion.div>

          {/* Expanded State: Eyebrow + Italic Editorial Quote */}
          <motion.div
            style={{ opacity: quoteOpacity, y: quoteY }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 md:px-14 text-center"
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-300/80 mb-6">
              The Philosophy
            </p>
            <p className="font-[family-name:var(--font-inter)] italic text-xl sm:text-2xl md:text-4xl lg:text-[2.6rem] font-medium leading-[1.32] text-white max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              {text}
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom Scroll Hint (disappears once expansion starts) */}
        <motion.p
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute bottom-10 text-[10px] uppercase tracking-[0.42em] text-zinc-500"
        >
          Scroll to expand
        </motion.p>
      </div>
    </section>
  );
}