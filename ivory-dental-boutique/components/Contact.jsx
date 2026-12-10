"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/content";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 md:py-36">
      <div className="container">
        <div className="mb-16">
          <p className="section-label mb-6">07 / {contact.eyebrow}</p>
          <h2 className="display-font text-[clamp(3.5rem,8vw,8rem)] leading-[0.9]">{contact.heading}</h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-black/60">{contact.description}</p>
        </div>

        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="space-y-9">
            <div>
              <Phone size={19} className="mb-4 text-[#E4572E]" />
              <p className="section-label">CALL US</p>
              <a href={`tel:${contact.phone}`} className="mt-2 block text-sm">
                {contact.phone}
              </a>
            </div>

            <div>
              <Mail size={19} className="mb-4 text-[#E4572E]" />
              <p className="section-label">EMAIL</p>
              <a href={`mailto:${contact.email}`} className="mt-2 block text-sm">
                {contact.email}
              </a>
            </div>

            <div>
              <MapPin size={19} className="mb-4 text-[#E4572E]" />
              <p className="section-label">VISIT OUR STUDIO</p>
              <p className="mt-2 text-sm leading-7">{contact.address}</p>
            </div>

            <div>
              <p className="section-label">OPENING HOURS</p>
              <p className="mt-2 text-sm">{contact.hours}</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-t border-black pt-8">
            {submitted ? (
              <div className="flex min-h-80 flex-col items-center justify-center text-center">
                <CheckCircle2 size={42} className="text-[#E4572E]" />
                <h3 className="display-font mt-6 text-4xl">Thank you.</h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-black/60">{contact.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label className="section-label" htmlFor="name">
                      YOUR NAME *
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Full name"
                      className="mt-3 w-full border-b border-black/30 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#E4572E]"
                    />
                  </div>

                  <div>
                    <label className="section-label" htmlFor="email">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="mt-3 w-full border-b border-black/30 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#E4572E]"
                    />
                  </div>

                  <div>
                    <label className="section-label" htmlFor="phone">
                      PHONE NUMBER
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 000 000 0000"
                      className="mt-3 w-full border-b border-black/30 bg-transparent py-3 text-sm outline-none transition-colors focus:border-[#E4572E]"
                    />
                  </div>

                  <div>
                    <label className="section-label" htmlFor="treatment">
                      INTERESTED IN
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={form.treatment}
                      onChange={handleChange}
                      className="mt-3 w-full border-b border-black/30 bg-transparent py-3 text-sm outline-none focus:border-[#E4572E]">
                      <option value="">Select a treatment</option>
                      {contact.treatments.map((treatment) => (
                        <option key={treatment} value={treatment}>
                          {treatment}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="section-label" htmlFor="message">
                    TELL US A LITTLE MORE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your smile goals..."
                    className="mt-3 w-full resize-none border-b border-black/30 bg-transparent py-3 text-sm outline-none focus:border-[#E4572E]"
                  />
                </div>

                <button type="submit" className="pill-button">
                  {contact.submitLabel}
                  <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
