"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-28 md:py-40">
      <div className="container">
        <div className="mb-12 flex items-center justify-between border-b border-black pb-5">
          <span className="section-label">{about.number} / ABOUT IVORY</span>
          <span className="section-label">{about.eyebrow}</span>
        </div>

        <div className="grid items-center gap-16 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            <h2 className="display-font text-[clamp(3rem,6vw,6rem)] leading-[0.95] tracking-tight">{about.heading}</h2>

            <p className="mt-10 max-w-md text-xl leading-relaxed">“{about.quote}”</p>

            <p className="mt-6 max-w-md text-sm leading-8 text-black/60">{about.description}</p>

            <a href="#services" className="pill-button mt-9">
              Explore Our Services
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DED0]">
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-10 -left-8 hidden aspect-square w-40 overflow-hidden border-8 border-[#F5F0E6] bg-[#E8DED0] md:block">
              <Image
                src={about.secondaryImage}
                alt={about.secondaryImageAlt}
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
