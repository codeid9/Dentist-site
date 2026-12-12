"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Stethoscope } from "lucide-react";
import { doctors } from "@/data/content";

export default function Doctors() {
  return (
    <section id="doctors" className="relative overflow-hidden py-28">
      <div className="glow-orb absolute -left-40 top-20 h-96 w-96 bg-[#7C6CFF]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center">
          <span className="section-label">OUR EXPERTS</span>

          <h2 className="mt-6 font-heading text-4xl font-bold text-white md:text-5xl">
            Meet the minds behind
            <span className="gradient-text block">your smile.</span>
          </h2>

          <p className="muted-text mt-6 leading-8">
            Experienced dental professionals combining clinical knowledge with modern digital dentistry.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, index) => (
            <motion.article
              key={doctor.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-card group overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/4.2] overflow-hidden bg-[#141d30]">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-[#070B14]/70 px-4 py-2 backdrop-blur-md">
                  <Stethoscope size={14} className="text-[#2DE2C4]" />
                  <span className="text-[10px] font-semibold tracking-widest text-white">{doctor.specialty}</span>
                </div>
              </div>

              <div className="p-7">
                <h3 className="font-heading text-2xl font-bold text-white">{doctor.name}</h3>

                <div className="mt-3 flex items-center gap-2 text-sm text-[#2DE2C4]">
                  <GraduationCap size={17} />
                  {doctor.qualification}
                </div>

                <p className="muted-text mt-5 text-sm leading-7">{doctor.bio}</p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-[#2DE2C4]">
                  Book a consultation
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
