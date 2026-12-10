"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { site } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function Testimonials() {
  const items = site.testimonials.items;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % items.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [items.length]);

  const previous = () => setActive((current) => (current - 1 + items.length) % items.length);
  const next = () => setActive((current) => (current + 1) % items.length);
  const current = items[active];

  return (
    <section id="testimonials" className="bg-[#2b2622] py-24 text-[#fdfbf7] sm:py-32">
      <div className="section-wrap">
        <Reveal className="mx-auto max-w-[790px] text-center">
          <p className="eyebrow mb-5">{site.testimonials.eyebrow}</p>
          <h2 className="font-heading text-[clamp(43px,5.5vw,66px)] font-normal leading-none">{site.testimonials.title}</h2>
          <Quote size={31} strokeWidth={1} className="mx-auto mt-12 text-[#b8975a]" aria-hidden="true" />
          <div aria-live="polite" aria-atomic="true" className="mt-6 min-h-[180px]">
            <p key={active} className="font-heading text-[clamp(27px,4vw,42px)] leading-[1.25] text-[#f6f0e7]">“{current.quote}”</p>
            <p className="mt-8 text-[11px] font-medium uppercase tracking-[.2em] text-[#d4b77c]">{current.name}</p>
            <p className="mt-2 text-[11px] text-white/55">{current.detail}</p>
          </div>
          <div className="mt-9 flex items-center justify-center gap-7">
            <button onClick={previous} type="button" aria-label="Previous testimonial" className="flex h-10 w-10 items-center justify-center border border-white/25 transition-colors hover:border-[#d4b77c] hover:text-[#d4b77c]"><ArrowLeft size={17} /></button>
            <div className="flex items-center gap-3" role="group" aria-label="Choose testimonial">
              {items.map((item, index) => (
                <button key={item.name} type="button" onClick={() => setActive(index)} aria-label={`Show testimonial ${index + 1}`} aria-current={active === index ? "true" : undefined}
                  className={`h-[6px] transition-all ${active === index ? "w-7 bg-[#d4b77c]" : "w-[6px] bg-white/35"}`} />
              ))}
            </div>
            <button onClick={next} type="button" aria-label="Next testimonial" className="flex h-10 w-10 items-center justify-center border border-white/25 transition-colors hover:border-[#d4b77c] hover:text-[#d4b77c]"><ArrowRight size={17} /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
