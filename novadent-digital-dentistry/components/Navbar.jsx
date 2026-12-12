"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { brand, navigation } from "@/data/content";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/5 bg-[#070B14]/80 backdrop-blur-xl px-4">
      <nav className="container-main flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2DE2C4] to-[#7C6CFF] text-lg font-bold text-[#070B14]">
            N
          </div>
          <div>
            <p className="font-heading text-lg font-bold tracking-wide text-white">{brand.name}</p>
            <p className="text-[9px] tracking-[0.25em] text-[#8C96AD]">DIGITAL DENTISTRY</p>
          </div>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="text-sm text-[#8C96AD] transition hover:text-[#2DE2C4]">
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="gradient-button hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#070B14] md:flex">
          Book a Scan <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/5 bg-[#0F1626] lg:hidden">
            <div className="container-main flex flex-col gap-5 py-6">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-[#F4F7FB] transition hover:text-[#2DE2C4]">
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="gradient-button flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#070B14]">
                Book a Scan <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
