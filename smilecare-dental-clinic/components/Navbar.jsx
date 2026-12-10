"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Clock, Smile } from "lucide-react";
import { clinicInfo, navigation } from "@/data/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="hidden border-b border-blue-100 bg-blue-50 md:block">
        <div className="container flex items-center justify-between py-2 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-2">
            <Phone size={14} className="text-blue-600" />
            {clinicInfo.phone}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-blue-600" />
            {clinicInfo.hours}
          </span>
        </div>
      </div>

      <nav className="container flex h-20 items-center justify-between">
        <Link href="#home" className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Smile size={26} />
          </span>
          <span>
            <span className="block text-lg font-extrabold text-[#0F2A52]">SmileCare</span>
            <span className="block text-[10px] font-semibold tracking-widest text-slate-500">DENTAL CLINIC</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-600">
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 lg:block">
          Book Appointment
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-[#0F2A52] lg:hidden">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-100 bg-white p-5 shadow-lg lg:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-slate-700 hover:text-blue-600">
                {item.label}
              </Link>
            ))}

            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="rounded-xl bg-blue-600 px-5 py-3 text-center font-bold text-white">
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
