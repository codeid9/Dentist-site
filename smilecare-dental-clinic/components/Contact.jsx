"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send } from "lucide-react";
import { clinicInfo, services } from "@/data/content";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const phonePattern = /^[+]?[\d\s()-]{7,20}$/;

    if (!phonePattern.test(form.phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    setSuccess(true);
    setForm(initialForm);
  }

  return (
    <section id="contact" className="bg-blue-50/60 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-600">
            Book An Appointment
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#0F2A52] sm:text-4xl">
            Let's Take Care of
            <span className="text-blue-600"> Your Smile.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Ready for a healthier smile? Get in touch with our friendly team and schedule your visit.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Details */}
          <div className="rounded-3xl bg-[#0F2A52] p-8 text-white lg:col-span-2">
            <h3 className="text-2xl font-extrabold">Contact Information</h3>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Have questions? Reach out to us. Our team will be happy to help.
            </p>

            <div className="mt-10 space-y-8">
              <div className="flex gap-4">
                <MapPin className="shrink-0 text-teal-400" size={23} />
                <div>
                  <h4 className="font-bold">Our Location</h4>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{clinicInfo.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="shrink-0 text-teal-400" size={23} />
                <div>
                  <h4 className="font-bold">Phone Number</h4>
                  <a
                    href={`tel:${clinicInfo.phone.replace(/[^+\d]/g, "")}`}
                    className="mt-2 block text-sm text-blue-100 hover:text-white">
                    {clinicInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="shrink-0 text-teal-400" size={23} />
                <div>
                  <h4 className="font-bold">Email Address</h4>
                  <a href={`mailto:${clinicInfo.email}`} className="mt-2 block text-sm text-blue-100 hover:text-white">
                    {clinicInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="shrink-0 text-teal-400" size={23} />
                <div>
                  <h4 className="font-bold">Working Hours</h4>
                  <p className="mt-2 text-sm text-blue-100">{clinicInfo.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-bold">Find Our Clinic</h4>

              <div className="mt-4 overflow-hidden rounded-xl">
                <iframe
                  title="Demo Clinic Location"
                  src="https://maps.google.com/maps?q=New%20York%20City%2C%20USA&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Appointment Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-10 lg:col-span-3">
            <h3 className="text-2xl font-extrabold text-[#0F2A52]">Request An Appointment</h3>

            <p className="mt-2 text-sm text-slate-500">Fill out the form and we'll get back to you.</p>

            {success && (
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-teal-50 p-4 text-sm font-semibold text-teal-700">
                <CheckCircle2 size={21} />
                Appointment request submitted successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500">
                  <option value="">Select Service</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />

                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500">
                  <option value="">Preferred Time</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                </select>
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your dental concern (optional)"
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 sm:w-auto">
                Submit Request
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
