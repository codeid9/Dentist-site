"use client";

import { motion } from "framer-motion";
import { ScanFace, Zap, Crown, Layers, Activity, Sparkles, ArrowUpRight } from "lucide-react";
import { services } from "@/data/content";

const iconMap = {
  "scan-face": ScanFace,
  zap: Zap,
  crown: Crown,
  layers: Layers,
  activity: Activity,
  sparkles: Sparkles,
};

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 md:py-32">
      <div className="glow-orb absolute -left-40 top-20 h-96 w-96 opacity-10" />

      <div className="container-main relative z-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label">03 / OUR SERVICES</p>

            <h2 className="mt-5 max-w-2xl font-heading text-4xl font-semibold leading-tight text-white md:text-5xl">
              Advanced care.
              <span className="gradient-text"> Exceptional results.</span>
            </h2>
          </div>

          <p className="muted-text max-w-md text-sm leading-7">
            Explore modern dental treatments powered by digital precision, advanced technology and personalised care.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Sparkles;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card group relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#2DE2C4]/40">
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#2DE2C4]/5 blur-3xl transition-all duration-500 group-hover:bg-[#2DE2C4]/15" />

                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                    <Icon size={23} />
                  </div>

                  <span className="font-heading text-sm text-[#8C96AD]/60">{service.number}</span>
                </div>

                <div className="relative z-10 mt-10">
                  <h3 className="font-heading text-xl font-semibold text-white">{service.title}</h3>

                  <p className="muted-text mt-3 text-sm leading-7">{service.description}</p>
                </div>

                <a
                  href="#contact"
                  aria-label={`Enquire about ${service.title}`}
                  className="relative z-10 mt-7 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#8C96AD] transition-all duration-300 group-hover:border-[#2DE2C4] group-hover:bg-[#2DE2C4] group-hover:text-[#070B14]">
                  <ArrowUpRight size={18} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
