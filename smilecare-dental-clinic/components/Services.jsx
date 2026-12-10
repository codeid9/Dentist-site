"use client";

import { motion } from "framer-motion";
import { Stethoscope, Sparkles, ShieldCheck, Activity, Smile, Baby, Gem, Sun, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/data/content";

const icons = {
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Activity,
  Smile,
  Baby,
  Gem,
  Sun,
};

export default function Services() {
  return (
    <section id="services" className="bg-blue-50/60 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-600">
            Our Services
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#0F2A52] sm:text-4xl">
            Complete Dental Care
            <span className="text-blue-600"> Under One Roof.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            From routine checkups to advanced treatments, we offer everything your family needs for a healthy and
            beautiful smile.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
                className="group rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  {Icon && <Icon size={27} />}
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-[#0F2A52]">{service.title}</h3>

                <p className="mt-3 min-h-16 text-sm leading-7 text-slate-500">{service.description}</p>

                <Link href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600">
                  Book Now
                  <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
