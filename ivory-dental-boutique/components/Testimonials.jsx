"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((current) => (current + 1) % testimonials.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[active];

  return (
    <section className="bg-[#111111] py-28 text-[#F5F0E6] md:py-36">
      <div className="container">
        <div className="flex items-center justify-between">
          <p className="section-label text-[#E4572E]">06 / WORDS THAT MATTER</p>
          <Quote size={35} className="text-[#E4572E]" />
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}>
              <blockquote className="display-font text-[clamp(2rem,5vw,5rem)] leading-[1.12]">
                “{current.quote}”
              </blockquote>

              <div className="mt-12 flex flex-col justify-between gap-5 border-t border-white/20 pt-7 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold">{current.name}</p>
                  <p className="mt-2 text-xs uppercase tracking-wider text-white/40">{current.treatment}</p>
                </div>

                <div className="flex items-center gap-3">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.name}
                      onClick={() => setActive(index)}
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-pressed={active === index}
                      className={`h-1 rounded-full transition-all ${
                        active === index ? "w-12 bg-[#E4572E]" : "w-6 bg-white/30"
                      }`}
                    />
                  ))}

                  <button
                    onClick={previous}
                    aria-label="Previous testimonial"
                    className="ml-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black">
                    <ArrowLeft size={18} />
                  </button>

                  <button
                    onClick={next}
                    aria-label="Next testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
