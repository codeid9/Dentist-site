"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLink = (item) => (
    <a
      key={item.href}
      href={item.href}
      onClick={closeMenu}
      className={`text-[10px] font-medium uppercase tracking-[.19em] transition-colors ${
        scrolled ? "text-[#514a42] hover:text-[#b8975a]" : "text-white hover:text-[#d4b77c]"
      }`}>
      {item.label}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#fdfbf7]/95 shadow-[0_1px_0_rgba(184,151,90,.2)] backdrop-blur-md" : "bg-transparent"
      }`}>
      <div className="section-wrap relative flex h-[82px] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Primary navigation left" className="hidden items-center gap-8 lg:flex">
          {site.navigation.slice(0, 2).map(navLink)}
        </nav>

        <Link
          href="#top"
          aria-label="Lumina Dental Studio home"
          className={`absolute left-1/2 -translate-x-1/2 text-center transition-colors duration-300 lg:static lg:translate-x-0 ${
            scrolled ? "text-[#2b2622]" : "text-white"
          }`}>
          <span className="font-heading block text-[29px] leading-none tracking-[.035em]">lumina</span>
          <span className="mt-1 block text-[8px] font-medium uppercase tracking-[.34em]">Dental Studio</span>
        </Link>

        <nav aria-label="Primary navigation right" className="hidden items-center justify-end gap-8 lg:flex">
          {site.navigation.slice(2).map(navLink)}
          <a href="#contact" className="gold-button min-h-[42px] px-5">
            Book Now
          </a>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
          className={`ml-auto flex h-11 w-11 items-center justify-center transition-colors duration-300 lg:hidden ${
            scrolled ? "text-[#2b2622]" : "text-white"
          }`}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 top-[82px] z-40 flex flex-col items-center justify-center gap-9 bg-[#fdfbf7] transition-all duration-500 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}>
        {site.navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu} className="font-heading text-4xl">
            {item.label}
          </a>
        ))}

        <a href="#contact" onClick={closeMenu} className="gold-button mt-2">
          Book Your Consultation
        </a>
      </div>
    </header>
  );
}
