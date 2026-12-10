import Image from "next/image";
import { site } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function About() {
  const data = site.about;
  return (
    <section id="about" className="overflow-hidden py-24 sm:py-32">
      <div className="section-wrap grid items-center gap-16 lg:grid-cols-[.95fr_1fr] lg:gap-24">
        <Reveal className="px-2 pb-3 sm:px-4">
          <div className="image-frame">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={data.image} alt={data.imageAlt} fill sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="eyebrow mb-5">{data.eyebrow}</p>
          <h2 className="section-title max-w-[520px]">{data.title}</h2>
          <div className="gold-rule my-8" />
          <div className="max-w-[520px] space-y-5 text-[14px] leading-7 text-[#706960]">
            {data.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <a href="#contact" className="outline-button mt-9">Discover the Lumina difference</a>
          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-[#e6ddcf] pt-7">
            {data.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-[39px] leading-none text-[#b8975a] sm:text-[48px]">{stat.value}</p>
                <p className="mt-2 text-[9px] uppercase tracking-[.13em] text-[#77716a] sm:text-[10px]">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
