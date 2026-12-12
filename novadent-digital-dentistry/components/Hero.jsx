"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ScanLine, Sparkles } from "lucide-react";
import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="glow-orb absolute -left-40 top-20 h-96 w-96 bg-[#7C6CFF]/20 blur-[120px]" />
      <div className="glow-orb absolute -right-40 bottom-0 h-96 w-96 bg-[#2DE2C4]/10 blur-[120px]" />

      <div className="container-main relative z-10 grid items-center gap-16 py-20 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="section-label mb-7">
            <Sparkles size={14} />
            {hero.eyebrow}
          </div>

          <h1 className="font-heading text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {hero.heading}
            <span className="gradient-text block">{hero.accent}</span>
          </h1>

          <p className="muted-text mt-7 max-w-xl text-base leading-8 md:text-lg">{hero.description}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="gradient-button flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-[#070B14]">
              {hero.primaryCta}
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#about"
              className="ghost-button flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white">
              {hero.secondaryCta}
              <ArrowDown size={17} />
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-6 gap-y-4">
            {hero.stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#2DE2C4] shadow-[0_0_10px_#2DE2C4]" />
                <span className="text-sm text-[#8C96AD]">{stat}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-0 rounded-full bg-[#2DE2C4]/10 blur-[100px]" />

          <div className="glass-panel grid-background relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem]">
            <div className="absolute inset-8 rounded-full border border-[#2DE2C4]/10" />
            <div className="absolute inset-16 rounded-full border border-[#7C6CFF]/20" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-12 rounded-full border border-dashed border-[#2DE2C4]/30"
            />

            <div className="relative z-10 flex h-64 w-64 items-center justify-center rounded-full border border-[#2DE2C4]/20 bg-[#2DE2C4]/5 shadow-[0_0_80px_rgba(45,226,196,0.12)]">
              <svg
                viewBox="0 0 200 220"
                className="h-48 w-44 drop-shadow-[0_0_25px_rgba(45,226,196,0.4)]"
                fill="none"
                aria-label="Digital tooth illustration"
                role="img">
                <path
                  d="M100 15 C75 5 45 20 40 55 C35 90 55 120 65 160 C70 190 85 210 95 190 L105 145 L115 190 C125 210 140 190 145 160 C155 120 175 90 160 55 C155 20 125 5 100 15Z"
                  stroke="#2DE2C4"
                  strokeWidth="3"
                  fill="rgba(45,226,196,0.08)"
                />
                <path d="M65 55 Q100 35 135 55" stroke="#7C6CFF" strokeWidth="2" strokeLinecap="round" />
              </svg>

              <motion.div
                animate={{ y: [0, 180, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-8 right-8 h-px bg-[#2DE2C4] shadow-[0_0_15px_#2DE2C4]"
              />
            </div>

            <div className="absolute left-6 top-8 rounded-xl border border-white/10 bg-[#0F1626]/80 p-3 backdrop-blur-xl">
              <ScanLine size={18} className="text-[#2DE2C4]" />
              <p className="mt-2 text-[10px] text-[#8C96AD]">3D SCANNING</p>
              <p className="text-xs font-semibold text-white">Active</p>
            </div>

            <div className="absolute bottom-8 right-6 rounded-xl border border-white/10 bg-[#0F1626]/80 p-3 backdrop-blur-xl">
              <p className="text-[10px] text-[#8C96AD]">PRECISION</p>
              <p className="font-heading text-xl font-bold text-[#2DE2C4]">99.8%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
