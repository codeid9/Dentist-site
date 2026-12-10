import { ArrowUpRight } from "lucide-react";
import { brand, footer, contact } from "@/data/content";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#111111] text-[#F5F0E6]">
      <div className="container py-20">
        <div className="flex flex-col justify-between gap-10 border-b border-white/20 pb-14 md:flex-row md:items-end">
          <div>
            <p className="section-label text-[#E4572E]">{footer.statement}</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">{footer.description}</p>
          </div>

          <a href="#home" className="pill-button pill-button-light self-start">
            Back to top
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="py-16">
          <a
            href="#home"
            className="display-font block text-center text-[clamp(4rem,17vw,16rem)] leading-[0.8] tracking-[-0.09em]">
            {brand.name}
          </a>
        </div>

        <div className="flex flex-col justify-between gap-8 border-t border-white/20 pt-8 text-xs text-white/50 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {brand.fullName}. {footer.copyright}
          </p>

          <div className="flex flex-wrap gap-7">
            {footer.links.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors hover:text-[#E4572E]">
                {link.label}
              </a>
            ))}
            <a href={`mailto:${contact.email}`} className="transition-colors hover:text-[#E4572E]">
              Email Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
