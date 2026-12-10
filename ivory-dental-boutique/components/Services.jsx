"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { services } from "@/data/content";

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="bg-[#E9E1D5] py-28 md:py-36">
      <div className="container">
        <div className="mb-16 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-label mb-6">02 / WHAT WE DO</p>
            <h2 className="display-font text-[clamp(3rem,7vw,7rem)] leading-[0.9]">The services.</h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-black/60">
            Thoughtful treatments, carefully selected to bring out the best in your natural smile.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {services.map((service, index) => (
              <div
                key={service.number}
                onMouseEnter={() => setActive(index)}
                className="border-t border-black/30 py-6 last:border-b">
                <button
                  onClick={() => setActive(index)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={active === index}>
                  <div className="flex items-center gap-5">
                    <span className="text-xs text-[#E4572E]">{service.number}</span>
                    <span className="display-font text-2xl transition-colors hover:text-[#E4572E] md:text-4xl">
                      {service.title}
                    </span>
                  </div>

                  <Plus
                    size={22}
                    className={`shrink-0 transition-transform ${active === index ? "rotate-45 text-[#E4572E]" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {active === index && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-10 pt-4 text-sm leading-7 text-black/60 md:pl-11">
                      {service.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="relative hidden min-h-[470px] overflow-hidden bg-[#D6C9B8] lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0">
                <Image
                  src={services[active].image}
                  alt={services[active].title}
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between bg-[#F5F0E6] p-5">
              <div>
                <p className="section-label">IVORY TREATMENT</p>
                <p className="display-font mt-1 text-2xl">{services[active].title}</p>
              </div>
              <a
                href="#contact"
                aria-label="Enquire about this treatment"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-[#E4572E]">
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
