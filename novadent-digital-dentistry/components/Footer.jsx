"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp, Send, Sparkles, Share2 } from "lucide-react";
import { brand, footer } from "@/data/content";

const socialIcons = {
  Instagram: Share2,
  LinkedIn: Share2,
};
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="px-4 relative overflow-hidden border-t border-white/10 bg-[#070B14]">
      <div className="glow-orb absolute -right-40 top-0 h-80 w-80 bg-[#7C6CFF]/10 blur-[130px]" />

      <div className="container-main relative z-10">
        <div className="grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2DE2C4] to-[#7C6CFF] font-heading text-lg font-bold text-[#070B14]">
                N
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-white">{brand.name}</p>
                <p className="text-[9px] tracking-[0.25em] text-[#8C96AD]">DIGITAL DENTISTRY</p>
              </div>
            </a>

            <h2 className="mt-9 max-w-md font-heading text-3xl font-bold text-white md:text-4xl">{footer.statement}</h2>

            <p className="muted-text mt-5 max-w-sm leading-7">{footer.description}</p>

            <div className="mt-8 flex gap-3">
              {footer.social.map((social) => {
                const Icon = socialIcons[social.label];

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-[#8C96AD] transition hover:border-[#2DE2C4]/40 hover:text-[#2DE2C4]">
                    {Icon ? <Icon size={19} /> : <ArrowUpRight size={19} />}
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold tracking-widest text-white">QUICK LINKS</h3>

            <ul className="mt-7 space-y-5">
              {footer.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-[#8C96AD] transition hover:text-[#2DE2C4]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-[#2DE2C4]" />
              <h3 className="font-heading text-sm font-bold tracking-widest text-white">STAY CONNECTED</h3>
            </div>

            <p className="muted-text mt-5 text-sm leading-7">
              Get occasional updates about modern dentistry and new treatment experiences.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6">
              <div className="flex overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] focus-within:border-[#2DE2C4]/40">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  required
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-[#68738A]"
                />

                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex w-12 shrink-0 items-center justify-center bg-[#2DE2C4] text-[#070B14] transition hover:bg-[#7C6CFF]">
                  <Send size={17} />
                </button>
              </div>

              {subscribed && <p className="mt-3 text-xs text-[#2DE2C4]">Thank you for subscribing!</p>}
            </form>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#68738A]">
            © {new Date().getFullYear()} {brand.fullName}. {footer.copyright}
          </p>

          <motion.a
            href="#"
            whileHover={{ y: -4 }}
            className="flex items-center gap-2 text-xs font-semibold text-[#8C96AD] transition hover:text-[#2DE2C4]">
            BACK TO TOP
            <ArrowUp size={15} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
