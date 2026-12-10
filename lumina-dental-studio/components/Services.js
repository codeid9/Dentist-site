import { site } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function Services() {
  const data = site.services;
  return (
    <section id="services" className="bg-[#f8f5ef] py-24 sm:py-32">
      <div className="section-wrap">
        <Reveal className="mx-auto mb-14 max-w-[650px] text-center">
          <p className="eyebrow mb-5">{data.eyebrow}</p>
          <h2 className="section-title">{data.title}</h2>
          <p className="mx-auto mt-6 max-w-[460px] text-[14px] leading-7 text-[#77716a]">{data.intro}</p>
        </Reveal>
        <div className="grid border-l border-t border-[#e4dbcd] sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, index) => (
            <Reveal key={item.number} delay={(index % 3) * 0.06}>
              <article className="group min-h-[235px] border-b border-r border-[#e4dbcd] bg-transparent p-7 transition-all duration-500 hover:-translate-y-1 hover:bg-[#fdfbf7] sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[22px] text-[#b8975a]">{item.number}</span>
                  <span className="h-px w-9 bg-[#c9b58f] transition-all duration-300 group-hover:w-14" />
                </div>
                <h3 className="font-heading mt-9 text-[32px] leading-none">{item.title}</h3>
                <p className="mt-4 max-w-[290px] text-[13px] leading-6 text-[#77716a]">{item.text}</p>
                <a href="#contact" className="mt-6 inline-block text-[9px] font-medium uppercase tracking-[.18em] text-[#9b7c46]">Enquire about treatment <span aria-hidden="true">↗</span></a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
