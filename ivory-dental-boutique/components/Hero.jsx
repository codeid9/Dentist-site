"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { hero, brand } from "@/data/content";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pb-20 pt-36">
      <div className="container relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="section-label mb-10">
          {hero.eyebrow}
        </motion.p>

        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="display-font max-w-5xl text-[clamp(3.8rem,10vw,9.5rem)] leading-[0.88] tracking-[-0.065em]">
            {hero.heading}
            <br />
            <span className="accent-text italic">{hero.accent}</span>
          </motion.h1>
        </div>

        <div className="relative mt-12 grid items-end gap-10 md:grid-cols-2">
          <div className="relative">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="max-w-sm text-sm leading-7 text-black/60">
              {hero.description}
            </motion.p>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="pill-button mt-8">
              {hero.cta}
              <ArrowUpRight size={16} />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative ml-auto w-full max-w-[570px]">
            <div className="relative aspect-[1.25/1] overflow-hidden bg-[#E8DED0]">
              <img src={hero.image} alt={hero.imageAlt} className="h-full w-full object-cover" />
            </div>

            <div className="absolute -left-5 -top-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#E4572E] text-center text-[10px] font-semibold uppercase leading-4 tracking-wider text-white md:-left-10 md:h-32 md:w-32">
              <span>{brand.tagline}</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-black/20 pt-5">
          <span className="section-label">01 / A NEW PERSPECTIVE</span>

          <a
            href="#about"
            aria-label="Scroll to about section"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-black transition-colors hover:bg-black hover:text-white">
            <ArrowDownRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
