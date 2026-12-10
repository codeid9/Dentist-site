"use client";

import { motion } from "framer-motion";
import { difference } from "@/data/content";

export default function Difference() {
  return (
    <section id="difference" className="bg-[#111111] py-28 text-[#F5F0E6] md:py-36">
      <div className="container">
        <p className="section-label text-[#E4572E]">03 / {difference.eyebrow}</p>

        <h2 className="display-font mt-8 max-w-4xl text-[clamp(3rem,7vw,7rem)] leading-[0.95]">{difference.heading}</h2>

        <div className="mt-20 grid border-l border-t border-white/20 sm:grid-cols-2">
          {difference.points.map((point, index) => (
            <motion.div
              key={point.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-h-64 border-b border-r border-white/20 p-8 md:p-12">
              <span className="text-xs text-[#E4572E]">{point.number}</span>

              <h3 className="display-font mt-10 text-3xl md:text-4xl">{point.title}</h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
