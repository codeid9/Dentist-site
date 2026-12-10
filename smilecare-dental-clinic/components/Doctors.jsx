"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Clock } from "lucide-react";
import { doctors } from "@/data/content";

export default function Doctors() {
  return (
    <section id="doctors" className="bg-blue-50/60 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-600">
            Meet Our Team
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#0F2A52] sm:text-4xl">
            Meet the Experts Behind
            <span className="text-blue-600"> Your Smile.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Our experienced and caring dental professionals are dedicated to giving you the best possible dental
            experience.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-72 overflow-hidden bg-blue-100">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-extrabold text-[#0F2A52]">{doctor.name}</h3>

                <p className="mt-2 text-sm font-semibold text-blue-600">{doctor.specialty}</p>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <GraduationCap size={17} className="text-teal-600" />
                    {doctor.degree}
                  </p>

                  <p className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={16} className="text-teal-600" />
                    {doctor.experience}
                  </p>
                </div>

                <Link
                  href="#contact"
                  className="mt-6 flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white">
                  Book Appointment
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
