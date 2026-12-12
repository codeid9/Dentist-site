"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Crosshair, Zap, Heart, Eye, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { features } from "@/data/content";

const featureIcons = {
  Precision: Crosshair,
  Speed: Zap,
  Comfort: Heart,
  Transparency: Eye,
};

export default function WhyChooseUs() {
  const [activeFeature, setActiveFeature] = useState(0);

  const active = features[activeFeature];
  const ActiveIcon = featureIcons[active.title] || Crosshair;

  return (
    <section className="relative overflow-hidden py-28">
      <div className="glow-orb absolute -left-40 top-1/3 h-96 w-96 bg-[#7C6CFF]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <span className="section-label">WHY NOVADENT</span>

            <h2 className="mt-6 max-w-xl font-heading text-4xl font-bold leading-tight text-white md:text-5xl">
              Not just modern dentistry.
              <span className="gradient-text block">A smarter experience.</span>
            </h2>

            <p className="muted-text mt-6 max-w-lg leading-8">
              We combine digital innovation with thoughtful dental care to make every step of your treatment journey
              clearer, more efficient and more comfortable.
            </p>

            <div className="glass-panel relative mt-10 overflow-hidden rounded-3xl p-8">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#2DE2C4]/10 blur-3xl" />

              <motion.div
                key={active.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                  <ActiveIcon size={28} />
                </div>

                <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-[#2DE2C4]">{active.tag}</p>

                <h3 className="mt-3 font-heading text-2xl font-bold text-white">{active.heading}</h3>

                <p className="muted-text mt-4 leading-7">{active.description}</p>

                <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#2DE2C4]">
                  Discover our approach
                  <ArrowUpRight size={17} />
                </a>
              </motion.div>
            </div>
          </div>

          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = featureIcons[feature.title] || Crosshair;
              const isActive = activeFeature === index;

              return (
                <motion.button
                  key={feature.number}
                  type="button"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => setActiveFeature(index)}
                  aria-pressed={isActive}
                  className={`w-full rounded-2xl border p-6 text-left transition duration-300 ${
                    isActive
                      ? "border-[#2DE2C4]/40 bg-[#2DE2C4]/5"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}>
                  <div className="flex items-center gap-5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isActive ? "bg-[#2DE2C4]/10 text-[#2DE2C4]" : "bg-white/5 text-[#8C96AD]"
                      }`}>
                      <Icon size={23} />
                    </div>

                    <div className="flex-1">
                      <p className="text-xs tracking-widest text-[#8C96AD]">{feature.number}</p>

                      <h3 className="mt-1 font-heading text-lg font-semibold text-white">{feature.title}</h3>
                    </div>

                    {isActive ? (
                      <CheckCircle2 size={21} className="text-[#2DE2C4]" />
                    ) : (
                      <ArrowUpRight size={20} className="text-[#8C96AD]" />
                    )}
                  </div>

                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="muted-text mt-5 pl-[68px] text-sm leading-7">
                      {feature.description}
                    </motion.p>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
