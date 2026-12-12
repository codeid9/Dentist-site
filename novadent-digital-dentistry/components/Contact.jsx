"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowUpRight, CheckCircle2, Send, CalendarDays } from "lucide-react";
import { contact } from "@/data/content";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="glow-orb absolute -left-40 top-20 h-96 w-96 bg-[#2DE2C4]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        <div className="grid gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            <span className="section-label">{contact.eyebrow}</span>

            <h2 className="mt-6 font-heading text-4xl font-bold leading-tight text-white md:text-5xl">
              {contact.heading}
            </h2>

            <p className="muted-text mt-6 max-w-lg leading-8">{contact.description}</p>

            <div className="mt-12 space-y-7">
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                  <Phone size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#8C96AD]">Phone</p>
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                    className="mt-1 block font-medium text-white hover:text-[#2DE2C4]">
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                  <Mail size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#8C96AD]">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block font-medium text-white hover:text-[#2DE2C4]">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                  <MapPin size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#8C96AD]">Address</p>
                  <p className="mt-1 font-medium text-white">{contact.address}</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2DE2C4]/20 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                  <Clock size={21} />
                </div>
                <div>
                  <p className="text-sm text-[#8C96AD]">Opening Hours</p>
                  <p className="mt-1 font-medium text-white">{contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="glass-panel mt-12 overflow-hidden rounded-3xl">
              <div className="grid-background relative flex h-64 flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#2DE2C4]/30 bg-[#2DE2C4]/10 text-[#2DE2C4]">
                  <MapPin size={27} />
                </div>

                <h3 className="font-heading text-lg font-semibold text-white">Find Our Clinic</h3>

                <p className="muted-text mt-2 max-w-xs text-sm">{contact.address}</p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2DE2C4]">
                  View on Google Maps
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-panel h-fit rounded-3xl p-7 md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2DE2C4]/10 text-[#2DE2C4]">
                <CalendarDays size={23} />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-white">Request an Appointment</h3>
                <p className="mt-1 text-xs text-[#8C96AD]">Let's plan your dental journey.</p>
              </div>
            </div>

            {submitted ? (
              <div className="flex min-h-80 flex-col items-center justify-center text-center">
                <CheckCircle2 size={55} className="text-[#2DE2C4]" />
                <h3 className="mt-6 font-heading text-2xl font-bold text-white">Request Received!</h3>
                <p className="muted-text mt-3 max-w-sm leading-7">{contact.successMessage}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 text-sm font-semibold text-[#2DE2C4]">
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm text-[#8C96AD]">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#68738A] focus:border-[#2DE2C4]/50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm text-[#8C96AD]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#68738A] focus:border-[#2DE2C4]/50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-2 block text-sm text-[#8C96AD]">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#68738A] focus:border-[#2DE2C4]/50"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="mb-2 block text-sm text-[#8C96AD]">
                    Interested Treatment
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#0F1626] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#2DE2C4]/50">
                    <option value="">Select a treatment</option>
                    {contact.services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm text-[#8C96AD]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us a little about what you need..."
                    required
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#68738A] focus:border-[#2DE2C4]/50"
                  />
                </div>

                <button
                  type="submit"
                  className="gradient-button flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-[#070B14]">
                  {contact.submitLabel}
                  <Send size={17} />
                </button>

                <p className="text-center text-xs text-[#68738A]">
                  Your information will be used to respond to your request.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
