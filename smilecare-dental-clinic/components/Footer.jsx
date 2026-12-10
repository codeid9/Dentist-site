import Link from "next/link";
import { Smile, Phone, Mail, MapPin, ArrowRight, Globe, Camera, BriefcaseBusiness } from "lucide-react";
import { clinicInfo, navigation, services } from "@/data/content";

const socialLinks = [
  { name: "Facebook", icon: Globe, href: "#contact" },
  { name: "Instagram", icon: Camera, href: "#contact" },
  { name: "LinkedIn", icon: BriefcaseBusiness, href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F2A52] text-white">
      <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* About */}
        <div>
          <Link href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
              <Smile size={26} />
            </span>

            <span>
              <span className="block text-xl font-extrabold">SmileCare</span>
              <span className="text-[10px] tracking-widest text-blue-200">DENTAL CLINIC</span>
            </span>
          </Link>

          <p className="mt-6 text-sm leading-7 text-blue-100">
            Creating healthy, confident smiles with gentle and professional dental care for the entire family.
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ name, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-blue-600">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-extrabold">Quick Links</h3>

          <ul className="mt-6 space-y-4">
            {navigation.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="text-sm text-blue-100 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-extrabold">Our Services</h3>

          <ul className="mt-6 space-y-4">
            {services.slice(0, 6).map((service) => (
              <li key={service.title}>
                <Link href="#services" className="text-sm text-blue-100 transition hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-extrabold">Get In Touch</h3>

          <div className="mt-6 space-y-5">
            <p className="flex items-start gap-3 text-sm leading-6 text-blue-100">
              <MapPin size={19} className="mt-1 shrink-0 text-teal-400" />
              {clinicInfo.address}
            </p>

            <a
              href={`tel:${clinicInfo.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-3 text-sm text-blue-100 hover:text-white">
              <Phone size={18} className="text-teal-400" />
              {clinicInfo.phone}
            </a>

            <a
              href={`mailto:${clinicInfo.email}`}
              className="flex items-center gap-3 text-sm text-blue-100 hover:text-white">
              <Mail size={18} className="text-teal-400" />
              {clinicInfo.email}
            </a>
          </div>

          <Link
            href="#contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold transition hover:bg-blue-700">
            Book Appointment
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-blue-200 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.
          </p>

          <p>Designed with care for healthier smiles.</p>
        </div>
      </div>
    </footer>
  );
}
