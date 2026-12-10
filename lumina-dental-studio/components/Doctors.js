import Image from "next/image";
import { site } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function Doctors() {
  const data = site.doctors;
  return (
    <section id="doctors" className="py-24 sm:py-32">
      <div className="section-wrap">
        <Reveal className="mx-auto mb-14 max-w-[650px] text-center">
          <p className="eyebrow mb-5">{data.eyebrow}</p>
          <h2 className="section-title">{data.title}</h2>
          <p className="mx-auto mt-6 max-w-[470px] text-[14px] leading-7 text-[#77716a]">{data.intro}</p>
        </Reveal>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {data.items.map((doctor, index) => (
            <Reveal key={doctor.name} delay={index * 0.08}>
              <article>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#eee7dc]">
                  <Image src={doctor.image} alt={doctor.imageAlt} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" className="object-cover transition-transform duration-700 hover:scale-[1.035]" />
                </div>
                <div className="border-b border-[#e6ddcf] py-6 text-center">
                  <h3 className="font-heading text-[32px]">{doctor.name}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[.13em] text-[#9b7c46]">{doctor.specialty}</p>
                  <p className="mt-3 text-[12px] text-[#77716a]">{doctor.experience}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
