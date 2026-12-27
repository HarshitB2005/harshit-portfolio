"use client";

import { motion } from "framer-motion";

export interface ExperienceItem {
  _id?: string;
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
}

export default function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section
      id="experience"
      className="relative px-6 md:px-14 py-28 md:py-36 bg-[#050505] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header with short orange line eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-7 bg-[#e0521f]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#e0521f]">
              Experience
            </p>
          </div>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Where I&apos;ve Been
          </h2>
          <p className="mt-4 text-sm md:text-[15px] text-zinc-400 max-w-md leading-relaxed">
            My professional journey through different roles and environments.
          </p>
        </motion.div>

        {/* Timeline Rows */}
        <div className="flex flex-col divide-y divide-white/10 border-t border-white/10">
          {items.map((item) => (
            <motion.div
              key={item._id || `${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="py-12 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10"
            >
              {/* Left Column: Date + Orange Company */}
              <div className="md:col-span-4">
                <p className="text-xs font-mono tracking-wide text-zinc-400">
                  {item.period}
                </p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0521f]">
                  {item.company}
                </p>
              </div>

              {/* Right Column: Role + Summary + Bullets */}
              <div className="md:col-span-8">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {item.role}
                </h3>
                <p className="mt-3 text-sm md:text-[15px] text-zinc-400 leading-relaxed max-w-2xl">
                  {item.summary}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="text-[#e0521f] text-xs mt-1">▸</span>
                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}