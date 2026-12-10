"use client";

import { motion } from "framer-motion";
import { Award, MonitorSmartphone, HeartHandshake, Users, PhoneCall, ArrowRight } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Award,
    title: "Experienced Dentists",
    description: "Our skilled dental professionals bring years of experience and expertise to every treatment.",
  },
  {
    icon: MonitorSmartphone,
    title: "Modern Technology",
    description: "We use advanced dental equipment and modern techniques for effective treatment.",
  },
  {
    icon: HeartHandshake,
    title: "Gentle Treatment",
    description: "Your comfort matters. We make every visit relaxing, caring and stress-free.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description: "From little smiles to senior smiles, we provide dental care for every generation.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="mb-14 max-w-2xl">
          <span className="inline-block rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-600">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#0F2A52] sm:text-4xl">
            The SmileCare Difference
            <span className="text-blue-600"> You Can Trust.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            We combine expert dental care with a friendly atmosphere to make every visit a positive experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-[#0F2A52]">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Emergency Banner */}
        <div className="relative mt-14 overflow-hidden rounded-3xl bg-[#0F2A52] p-8 text-white md:p-12">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-teal-300">
                NEED URGENT DENTAL CARE?
              </span>

              <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl">Dental Emergency? We're Here to Help.</h3>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Contact our clinic for assistance with urgent dental concerns and to discuss the earliest available
                appointment.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-4 font-bold text-white transition hover:bg-teal-600">
                <PhoneCall size={18} />
                Call Us
              </a>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-4 font-bold text-white transition hover:bg-white/10">
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
