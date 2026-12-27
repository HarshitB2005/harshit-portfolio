"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";

export interface ProjectItem {
  _id?: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
}

const CARD_TINTS = [
  "from-[#1c1311] via-[#0c0c0d] to-[#0a0a0b]", // subtle ember
  "from-[#12161c] via-[#0c0c0d] to-[#0a0a0b]", // subtle steel blue
  "from-[#1a1114] via-[#0c0c0d] to-[#0a0a0b]", // subtle burgundy
  "from-[#15121a] via-[#0c0c0d] to-[#0a0a0b]", // subtle plum
];

export default function Projects({ projects }: { projects: ProjectItem[] }) {
  const total = String(projects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="relative py-28 md:py-36 px-5 sm:px-8 md:px-14 bg-[#050505] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* SELECTED PROJECTS — Pops smoothly EVERY time you scroll to it */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-white">
            Selected Projects
          </h2>
          <p className="mt-4 text-[10px] sm:text-xs md:text-[13px] uppercase tracking-[0.24em] text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            From creative design studios to full-stack web systems — crafted with motion, purpose, and precision.
          </p>
        </motion.div>

        {/* Non-Overlapping Alternating Cards — Each pops in on scroll */}
        <div className="flex flex-col gap-10 md:gap-14">
          {projects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const isReversed = idx % 2 === 1;
            const tint = CARD_TINTS[idx % CARD_TINTS.length];

            return (
              <motion.article
                key={project._id || project.title}
                initial={{ opacity: 0, y: 55, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative rounded-[28px] border border-white/10 bg-gradient-to-br ${tint} p-6 sm:p-8 md:p-12 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.7)] hover:border-white/25 transition-colors duration-300`}
              >
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col gap-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* Top Row: Code Icon + Live Site Pill + 01 / 0N Counter */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View source code"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:border-white/40 hover:text-white transition-colors"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white hover:border-[#e0521f] hover:bg-white/10 transition-colors"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-white group-hover:bg-[#e0521f] transition-colors" />
                            Live Site
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      <span className="text-[11px] font-mono tracking-widest text-zinc-500">
                        {num} / {total}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-white leading-[1.1]">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-zinc-400 text-sm md:text-[15px] leading-relaxed max-w-xl">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/12 bg-black/40 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* macOS Browser Mockup Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="rounded-2xl border border-white/10 bg-[#141416] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                      {/* macOS Browser Header Dots */}
                      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/5 bg-[#0e0e10]">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                      </div>

                      {/* Screenshot Area */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                        {project.imageUrl ? (
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#19191c] via-[#101012] to-black p-6 text-center">
                            <span className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl md:text-4xl font-bold text-white/90 tracking-tight uppercase">
                              {project.title}
                            </span>
                            <span className="mt-2 text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                              Preview Image Pending
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}