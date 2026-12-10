"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { brand, navigation, contact } from "@/data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="absolute left-0 top-0 z-50 w-full">
        <div className="container flex h-24 items-center justify-between border-b border-black/15">
          <a href="#home" onClick={closeMenu} className="relative z-[60] text-2xl font-bold tracking-[-0.08em]">
            {brand.name}
            <span className="ml-1 text-[9px] font-medium tracking-[0.15em]">®</span>
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            className="relative z-[60] flex items-center gap-3 rounded-full border border-black px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-black hover:text-white">
            {isOpen ? "Close" : "Menu"}
            {isOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#111111] px-6 pb-10 pt-32 text-[#F5F0E6] md:px-12">
            <nav className="container">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.number}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex items-center justify-between border-b border-white/20 py-5">
                  <div className="flex items-center gap-6">
                    <span className="text-xs text-[#E4572E]">{item.number}</span>
                    <span className="display-font text-4xl transition-colors group-hover:text-[#E4572E] md:text-6xl">
                      {item.label}
                    </span>
                  </div>

                  <ArrowUpRight className="opacity-0 transition-all group-hover:opacity-100" size={28} />
                </motion.a>
              ))}
            </nav>

            <div className="container flex flex-col justify-between gap-5 text-sm text-white/50 sm:flex-row">
              <span>{contact.email}</span>
              <span>{brand.tagline}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
