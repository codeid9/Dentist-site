"use client";

import { motion } from "framer-motion";
import { ScanLine, PanelsTopLeft, Stethoscope, Smile, ArrowRight } from "lucide-react";
import { process } from "@/data/content";

const stepIcons = [ScanLine, PanelsTopLeft, Stethoscope, Smile];

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-28">
      <div className="glow-orb absolute -right-40 top-0 h-96 w-96 bg-[#2DE2C4]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center">
          <span className="section-label">{process.eyebrow}</span>

          <h2 className="mt-6 font-heading text-4xl font-bold text-white md:text-5xl">{process.heading}</h2>

          <p className="muted-text mt-6 leading-8">
            A simple, technology-driven journey designed to make your dental experience more understandable from
            beginning to end.
          </p>
        </motion.div>

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-12 hidden h-px bg-gradient-to-r from-[#2DE2C4]/10 via-[#2DE2C4]/50 to-[#7C6CFF]/10 lg:block" />

          {process.steps.map((step, index) => {
            const Icon = stepIcons[index] || Smile;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="glass-card relative rounded-3xl p-7">
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                    <Icon size={26} />
                  </div>

                  <span className="font-heading text-3xl font-bold text-white/10">{step.number}</span>
                </div>

                <h3 className="mt-9 font-heading text-2xl font-bold text-white">{step.title}</h3>

                <p className="muted-text mt-4 min-h-20 text-sm leading-7">{step.description}</p>

                {index !== process.steps.length - 1 && (
                  <div className="mt-7 flex items-center gap-2 text-xs font-semibold tracking-widest text-[#2DE2C4]">
                    NEXT STEP
                    <ArrowRight size={15} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
