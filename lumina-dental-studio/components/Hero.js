import Image from "next/image";
import { site } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[760px] h-[100svh] max-h-[980px] items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2200&q=90"
        alt="Elegant modern dental clinic reception"
        fill priority sizes="100vw" className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#211d19]/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#211d19]/20 via-transparent to-[#211d19]/35" />
      <div className="section-wrap relative z-10 flex flex-col items-center px-2 pt-20 text-center text-white">
        <p className="mb-7 text-[10px] font-medium uppercase tracking-[.3em] text-[#ead7b3]">{site.hero.eyebrow}</p>
        <h1 className="font-heading max-w-[920px] text-[clamp(52px,8vw,104px)] font-normal leading-[.91] tracking-[-.025em]">
          {site.hero.title}
        </h1>
        <p className="mt-8 max-w-[510px] text-[14px] leading-7 text-white/85 sm:text-[15px]">{site.hero.text}</p>
        <a href="#contact" className="gold-button mt-9">Book Your Consultation</a>
        <div className="mt-14 flex items-center gap-4 text-[9px] uppercase tracking-[.24em] text-white/80">
          <span className="h-px w-9 bg-[#d4b77c]" />
          {site.hero.trust}
          <span className="h-px w-9 bg-[#d4b77c]" />
        </div>
      </div>
      <a href="#about" aria-label="Scroll to about the clinic" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[8px] uppercase tracking-[.24em] text-white/70 sm:flex">
        Scroll to discover <span className="h-9 w-px bg-[#d4b77c]/80" />
      </a>
    </section>
  );
}
