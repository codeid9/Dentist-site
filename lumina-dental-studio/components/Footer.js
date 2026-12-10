import Link from "next/link";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#24201d] text-[#fdfbf7]">
      <div className="section-wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <Link href="#top" className="inline-block text-center">
            <span className="font-heading block text-[34px] leading-none tracking-[.035em]">lumina</span>
            <span className="mt-1 block text-[8px] uppercase tracking-[.34em]">Dental Studio</span>
          </Link>
          <p className="mt-6 max-w-[250px] text-[12px] leading-6 text-white/55">{site.footer.description}</p>
          <div className="mt-6 flex gap-3">
            <a href={site.footer.social[0].href} target="_blank" rel="noreferrer" aria-label="Instagram (opens in a new tab)" className="flex h-9 w-9 items-center justify-center border border-white/20 transition-colors hover:border-[#d4b77c] hover:text-[#d4b77c]"><Instagram size={16} /></a>
            <a href={site.footer.social[1].href} target="_blank" rel="noreferrer" aria-label="Facebook (opens in a new tab)" className="flex h-9 w-9 items-center justify-center border border-white/20 transition-colors hover:border-[#d4b77c] hover:text-[#d4b77c]"><Facebook size={16} /></a>
          </div>
        </div>
        <div>
          <h2 className="eyebrow mb-6">Explore</h2>
          <ul className="space-y-4 text-[12px] text-white/65">
            {site.navigation.map((item) => <li key={item.href}><a href={item.href} className="transition-colors hover:text-[#d4b77c]">{item.label}</a></li>)}
            <li><a href="#contact" className="transition-colors hover:text-[#d4b77c]">Contact</a></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-6">Treatments</h2>
          <ul className="space-y-4 text-[12px] text-white/65">
            {site.services.items.map((item) => <li key={item.number}><a href="#services" className="transition-colors hover:text-[#d4b77c]">{item.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-6">Get in touch</h2>
          <p className="text-[12px] leading-6 text-white/65">{site.contact.address}</p>
          <a href={`tel:${site.contact.phone.replaceAll(" ", "")}`} className="mt-4 block text-[12px] text-white/65 hover:text-[#d4b77c]">{site.contact.phone}</a>
          <a href={`mailto:${site.contact.email}`} className="mt-2 block break-all text-[12px] text-white/65 hover:text-[#d4b77c]">{site.contact.email}</a>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-[#d4b77c]">Book your consultation <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-wrap flex flex-col gap-3 py-5 text-[9px] tracking-[.08em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.footer.copyright}</p>
          <p>Designed with care. Made for your smile.</p>
        </div>
      </div>
    </footer>
  );
}
