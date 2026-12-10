"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
            Patient Testimonials
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#0F2A52] sm:text-4xl">
            Smiles That Speak
            <span className="text-blue-600"> for Themselves.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Don't just take our word for it. Here's what our happy patients have to say about their experience.
          </p>
        </div>

        {/* Overall Rating */}
        <div className="mx-auto mb-12 flex max-w-sm flex-col items-center rounded-3xl border border-blue-100 bg-blue-50/60 p-7">
          <h3 className="text-5xl font-extrabold text-[#0F2A52]">4.9/5</h3>

          <div className="mt-3 flex gap-1 text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={21} fill="currentColor" />
            ))}
          </div>

          <p className="mt-3 text-sm font-semibold text-slate-600">Excellent Patient Experience</p>
        </div>

        {/* Review Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.12 }}
              className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-yellow-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={17} fill="currentColor" />
                  ))}
                </div>

                <Quote size={30} className="text-blue-100" />
              </div>

              <p className="mt-6 min-h-28 text-sm leading-8 text-slate-600">"{review.review}"</p>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-6">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image src={review.image} alt={review.name} fill sizes="48px" className="object-cover" />
                </div>

                <div>
                  <h4 className="font-bold text-[#0F2A52]">{review.name}</h4>
                  <p className="mt-1 text-xs text-slate-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
