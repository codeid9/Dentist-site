"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { site, serviceOptions } from "@/data/content";
import Reveal from "@/components/Reveal";

const initialForm = { name: "", phone: "", email: "", service: "", date: "", message: "" };

export default function Contact() {
  const data = site.contact;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[+()\d\s-]{7,20}$/.test(form.phone.trim())) nextErrors.phone = "Please enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (!form.service) nextErrors.service = "Please select a treatment.";
    if (form.date && form.date < new Date().toISOString().slice(0, 10)) nextErrors.date = "Please choose a future date.";
    return nextErrors;
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSubmitted(true);
    setForm(initialForm);
  };

  const contactRows = [
    { icon: MapPin, title: "Visit our studio", value: data.address },
    { icon: Phone, title: "Call our team", value: data.phone, href: `tel:${data.phone.replaceAll(" ", "")}` },
    { icon: Mail, title: "Write to us", value: data.email, href: `mailto:${data.email}` }
  ];

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="section-wrap">
        <Reveal className="mx-auto mb-14 max-w-[680px] text-center">
          <p className="eyebrow mb-5">{data.eyebrow}</p>
          <h2 className="section-title">{data.title}</h2>
          <p className="mx-auto mt-6 max-w-[500px] text-[14px] leading-7 text-[#77716a]">{data.intro}</p>
        </Reveal>
        <div className="grid gap-16 lg:grid-cols-[1.05fr_.75fr] lg:gap-24">
          <Reveal>
            <div className="border border-[#e6ddcf] p-7 sm:p-10">
              <h3 className="font-heading text-[34px]">Request a consultation</h3>
              <p className="mt-2 text-[12px] text-[#77716a]">Share a few details and our team will be in touch.</p>
              {submitted ? (
                <div role="status" className="mt-9 border border-[#d8c9a9] bg-[#f8f5ef] p-6">
                  <CheckCircle2 className="mb-3 text-[#9b7c46]" size={26} />
                  <p className="font-heading text-[27px]">Thank you for reaching out.</p>
                  <p className="mt-2 text-[13px] leading-6 text-[#77716a]">Your request has been recorded in this demo. Connect the form to your booking system or email service before going live.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-5 text-[10px] uppercase tracking-[.15em] text-[#9b7c46] underline underline-offset-4">Send another request</button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-7 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Your name" name="name" value={form.name} onChange={update} error={errors.name} placeholder="Full name" />
                    <Field label="Phone number" name="phone" value={form.phone} onChange={update} error={errors.phone} placeholder="+44 ..." />
                    <Field label="Email address" name="email" type="email" value={form.email} onChange={update} error={errors.email} placeholder="you@example.com" />
                    <div>
                      <label htmlFor="service" className="text-[10px] font-medium uppercase tracking-[.15em] text-[#77716a]">Treatment of interest</label>
                      <select id="service" name="service" value={form.service} onChange={update} className="form-field text-[13px]">
                        <option value="">Select a treatment</option>
                        {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                      {errors.service && <p className="mt-1 text-[11px] text-red-700">{errors.service}</p>}
                    </div>
                    <div>
                      <label htmlFor="date" className="text-[10px] font-medium uppercase tracking-[.15em] text-[#77716a]">Preferred date (optional)</label>
                      <input id="date" name="date" type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={update} className="form-field text-[13px]" />
                      {errors.date && <p className="mt-1 text-[11px] text-red-700">{errors.date}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="text-[10px] font-medium uppercase tracking-[.15em] text-[#77716a]">A little more (optional)</label>
                    <textarea id="message" name="message" rows={3} value={form.message} onChange={update} placeholder="Tell us how we can help..." className="form-field resize-y text-[13px]" />
                  </div>
                  <button type="submit" className="gold-button w-full sm:w-auto">Book Your Consultation</button>
                  <p className="text-[10px] leading-5 text-[#91897f]">By submitting, you agree that our team may contact you about your enquiry.</p>
                </form>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="pt-2">
            <div className="space-y-8">
              {contactRows.map(({ icon: Icon, title, value, href }) => (
                <div key={title} className="flex gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d9c8a6] text-[#9b7c46]"><Icon size={18} strokeWidth={1.4} /></div>
                  <div><p className="text-[10px] uppercase tracking-[.17em] text-[#9b7c46]">{title}</p>
                    {href ? <a href={href} className="mt-2 inline-block text-[14px] text-[#514a42] hover:text-[#9b7c46]">{value}</a> : <p className="mt-2 text-[14px] leading-6 text-[#514a42]">{value}</p>}
                  </div>
                </div>
              ))}
              <div className="flex gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#d9c8a6] text-[#9b7c46]"><Clock size={18} strokeWidth={1.4} /></div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[.17em] text-[#9b7c46]">Opening hours</p>
                  <div className="mt-2 space-y-2">
                    {data.hours.map((hour) => <div key={hour.days} className="flex justify-between gap-5 text-[12px] text-[#514a42]"><span>{hour.days}</span><span className="text-right">{hour.time}</span></div>)}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 h-[230px] overflow-hidden border border-[#e6ddcf]">
              <iframe title="Map showing Lumina Dental Studio location in Mayfair, London" src={data.mapEmbed} width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, error, placeholder, type = "text" }) {
  return (
    <div>
      <label htmlFor={name} className="text-[10px] font-medium uppercase tracking-[.15em] text-[#77716a]">{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} className="form-field text-[13px]" aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />
      {error && <p id={`${name}-error`} className="mt-1 text-[11px] text-red-700">{error}</p>}
    </div>
  );
}
