"use client";

import { motion } from "framer-motion";
import { about } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <div className="container-main">
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}>
            <span className="section-label">{about.eyebrow}</span>

            <h2 className="mt-6 font-heading text-4xl font-bold leading-tight text-white md:text-5xl">
              {about.heading}
            </h2>

            <p className="muted-text mt-7 max-w-xl leading-8">{about.description}</p>

            <div className="mt-12 grid grid-cols-2 gap-5">
              {about.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="glass-card rounded-2xl p-6">
                  <p className="font-heading text-3xl font-bold text-[#2DE2C4] md:text-4xl">
                    {stat.value.toLocaleString()}
                    {stat.suffix}
                  </p>

                  <p className="mt-2 text-sm text-[#8C96AD]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute left-[19px] top-4 h-[90%] w-px bg-gradient-to-b from-[#2DE2C4] via-[#7C6CFF] to-transparent" />

            <div className="space-y-10">
              {about.milestones.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="relative flex gap-7">
                  <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2DE2C4]/40 bg-[#0F1626]">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#2DE2C4] shadow-[0_0_12px_#2DE2C4]" />
                  </div>

                  <div className="glass-card flex-1 rounded-2xl p-6">
                    <span className="font-heading text-sm font-bold tracking-widest text-[#2DE2C4]">{item.year}</span>

                    <h3 className="mt-3 font-heading text-xl font-semibold text-white">{item.title}</h3>

                    <p className="muted-text mt-3 text-sm leading-7">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
