"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Sparkles,
  Send,
  ArrowUp,
  Code2,
  Briefcase,
  Globe,
} from "lucide-react";

interface ContactProps {
  name: string;
  email: string;
  location: string;
  availability: string;
  githubUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
}

export default function Contact({
  name,
  email,
  location,
  availability,
  githubUrl,
  linkedinUrl,
  instagramUrl,
}: ContactProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer
      id="contact"
      className="relative px-6 md:px-14 pt-28 md:pt-36 pb-12 bg-[#050505] border-t border-white/5 overflow-hidden"
    >
      {/* Subtle burnt-orange bottom ambient glow */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#e0521f]/18 blur-[140px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#e0521f] mb-4">
            Get in Touch
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.06] max-w-3xl mx-auto">
            Let&apos;s Create Something Extraordinary
          </h2>
          <p className="mt-5 text-sm md:text-[15px] text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Have a project in mind or want to collaborate? Send a message and let&apos;s talk.
          </p>
        </motion.div>

        {/* Two Side-by-Side Rounded Dark Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 pb-20">
          {/* Left Card: Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0b0b0c] p-8 md:p-10 flex flex-col justify-between gap-12"
          >
            <div className="space-y-7">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                Contact Details
              </h3>

              <div className="flex items-start gap-4">
                <div className="rounded-xl border border-[#e0521f]/25 bg-[#e0521f]/12 p-2.5 text-[#e0521f]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-1 block text-sm text-white hover:text-[#e0521f] transition-colors break-all"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl border border-[#e0521f]/25 bg-[#e0521f]/12 p-2.5 text-[#e0521f]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-white">{location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl border border-[#e0521f]/25 bg-[#e0521f]/12 p-2.5 text-[#e0521f]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                    Availability
                  </p>
                  <p className="mt-1 text-sm font-medium text-emerald-400">
                    {availability}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500 mb-3">
                Connect
              </p>
              <div className="flex items-center gap-3">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:border-[#e0521f] hover:text-white transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:border-[#e0521f] hover:text-white transition-colors"
                  >
                    <Briefcase className="w-4 h-4" />
                  </a>
                )}
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Website / Social"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:border-[#e0521f] hover:text-white transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Card: Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0b0b0c] p-8 md:p-10 flex flex-col gap-5"
          >
            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2">
                Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-zinc-600 focus:border-[#e0521f] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-zinc-600 focus:border-[#e0521f] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2">
                Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3.5 text-sm text-white placeholder-zinc-600 focus:border-[#e0521f] focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#e0521f] text-white py-3.5 text-sm font-semibold shadow-[0_10px_30px_rgba(224,82,31,0.4)] hover:bg-[#f0622f] transition-all disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send className="w-4 h-4" />
            </button>

            {status === "sent" && (
              <p className="text-sm text-emerald-400 text-center">
                Message sent! I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400 text-center">
                Could not send yet (we&apos;ll wire Resend in Phase 4).
              </p>
            )}
          </motion.form>
        </div>

        {/* Footer Bottom Line */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>© 2026 {name}. Crafted with passion.</span>
          <div className="flex items-center gap-6">
            <a
              href="/admin"
              className="text-zinc-700 hover:text-zinc-400 transition-colors"
            >
              Admin
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              Back to top <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}