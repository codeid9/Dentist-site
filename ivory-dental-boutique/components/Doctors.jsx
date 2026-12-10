"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { doctors } from "@/data/content";

export default function Doctors() {
  return (
    <section id="doctors" className="bg-[#E9E1D5] py-28 md:py-36">
      <div className="container">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label mb-6">05 / THE PEOPLE BEHIND IVORY</p>
            <h2 className="display-font text-[clamp(3rem,7vw,7rem)] leading-[0.9]">Meet the artists.</h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-black/60">
            A thoughtful team bringing together clinical expertise and an eye for beautiful details.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.7 }}>
              <div className="relative aspect-[4/5] overflow-hidden bg-[#D6C9B8]">
                <Image
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="mt-6 flex items-start justify-between gap-3">
                <div>
                  <p className="section-label text-[#E4572E]">{doctor.specialty}</p>

                  <h3 className="display-font mt-3 text-3xl">{doctor.name}</h3>

                  <p className="mt-2 text-xs text-black/50">{doctor.qualification}</p>
                </div>

                <ArrowUpRight size={22} />
              </div>

              <p className="mt-5 max-w-sm text-sm leading-7 text-black/60">{doctor.bio}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
