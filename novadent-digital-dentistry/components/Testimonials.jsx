"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * 360,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden py-28">
      <div className="glow-orb absolute -right-40 top-20 h-96 w-96 bg-[#7C6CFF]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl">
            <span className="section-label">PATIENT STORIES</span>

            <h2 className="mt-6 font-heading text-4xl font-bold text-white md:text-5xl">
              Experiences that
              <span className="gradient-text block">speak for themselves.</span>
            </h2>

            <p className="muted-text mt-6 leading-8">
              Discover how modern technology and thoughtful care shape a better dental experience.
            </p>
          </motion.div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous testimonials"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-[#2DE2C4] hover:text-[#2DE2C4]">
              <ArrowLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next testimonials"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-[#2DE2C4] hover:text-[#2DE2C4]">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="glass-card w-[85%] shrink-0 snap-start rounded-3xl p-8 sm:w-[55%] lg:w-[calc(33.333%-16px)]">
              <Quote size={35} className="text-[#2DE2C4]/40" />

              <div className="mt-7 flex gap-1">
                {Array.from({
                  length: testimonial.rating,
                }).map((_, i) => (
                  <Star key={i} size={16} fill="#2DE2C4" stroke="#2DE2C4" />
                ))}
              </div>

              <p className="mt-6 min-h-36 text-base leading-8 text-[#F4F7FB]">"{testimonial.quote}"</p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h3 className="font-heading font-semibold text-white">{testimonial.name}</h3>

                <p className="mt-2 text-xs tracking-wide text-[#8C96AD]">{testimonial.treatment}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
