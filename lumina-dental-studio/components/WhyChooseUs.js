import { Heart, Sparkles, Microscope, ShieldCheck } from "lucide-react";
import { site } from "@/data/content";
import Reveal from "@/components/Reveal";

const icons = { heart: Heart, sparkles: Sparkles, microscope: Microscope, shield: ShieldCheck };

export default function WhyChooseUs() {
  const data = site.reasons;
  return (
    <section className="bg-[#f3ebdd] py-24 sm:py-28">
      <div className="section-wrap">
        <Reveal className="mx-auto mb-14 max-w-[620px] text-center">
          <p className="eyebrow mb-5">{data.eyebrow}</p>
          <h2 className="section-title">{data.title}</h2>
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {data.items.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={index * 0.07} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c8b58f] text-[#9c7c45]">
                  <Icon size={23} strokeWidth={1.25} aria-hidden="true" />
                </div>
                <h3 className="font-heading mt-6 text-[28px]">{item.title}</h3>
                <p className="mx-auto mt-3 max-w-[230px] text-[13px] leading-6 text-[#77716a]">{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
