"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ name = "Harshit Bhatia" }: { name?: string }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Lock scroll while the intro loader is playing
    document.body.style.overflow = "hidden";

    const duration = 1800; // ~1.8s smooth count from 0 to 100
    const startTime = performance.now();

    let rafId = 0;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve so it accelerates and eases into 100
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * 100);

      setProgress(value);

      if (t < 1) {
        rafId = requestAnimationFrame(update);
      } else {
        setTimeout(() => {
          setIsDone(true);
          document.body.style.overflow = "";
        }, 320); // brief hold at 100 just like the video
      }
    };

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-white select-none"
        >
          {/* Big Centered Counter */}
          <span className="font-[family-name:var(--font-space-grotesk)] text-7xl sm:text-8xl md:text-9xl font-bold tracking-tight tabular-nums">
            {progress}
          </span>

          {/* Thin Horizontal Progress Line */}
          <div className="mt-6 h-[1px] w-44 sm:w-52 bg-white/15 overflow-hidden">
            <div
              className="h-full bg-white transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Spaced Uppercase Name Below */}
          <p className="mt-5 text-[10px] sm:text-xs font-medium uppercase tracking-[0.42em] text-zinc-400">
            {name}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}