"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, HeartPulse } from "lucide-react";

const stats = [
  { value: "12+", label: "Years of Experience", icon: Award },
  { value: "5K+", label: "Happy Patients", icon: Users },
  { value: "98%", label: "Patient Satisfaction", icon: HeartPulse },
];

const benefits = [
  "Experienced and caring dental professionals",
  "Modern equipment and advanced technology",
  "Comfortable and family-friendly environment",
  "Personalized treatment plans for every patient",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        {/* Image Collage */}
        <div className="relative mx-auto grid w-full max-w-xl grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85"
              alt="Dentist providing professional dental care"
              width={400}
              height={500}
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85"
              alt="Modern dental clinic equipment"
              width={400}
              height={500}
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-2xl bg-blue-600 px-6 py-4 text-center text-white shadow-xl sm:bottom-8">
            <p className="text-3xl font-extrabold">12+</p>
            <p className="text-xs font-semibold">Years of Excellence</p>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
            About SmileCare
          </span>

          <h2 className="mt-5 text-3xl leading-tight font-extrabold text-[#0F2A52] sm:text-4xl">
            Caring For Your Smile,
            <span className="text-blue-600"> Every Step of the Way.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            At SmileCare Dental Clinic, we believe everyone deserves a healthy and confident smile. Our friendly team
            combines professional expertise with modern technology to provide comfortable dental care for patients of
            all ages.
          </p>

          <div className="mt-8 space-y-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-3">
                <CheckCircle2 size={21} className="shrink-0 text-teal-500" />
                <span className="text-sm font-semibold text-slate-700">{benefit}</span>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-100 pt-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}>
                  <Icon size={23} className="mb-3 text-blue-600" />
                  <h3 className="text-xl font-extrabold text-[#0F2A52] sm:text-2xl">{stat.value}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
