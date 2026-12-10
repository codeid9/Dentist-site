import { hero } from "@/data/content";

export default function Marquee() {
  return (
    <section
      aria-label="Ivory Dental Boutique services"
      className="overflow-hidden border-y border-black bg-[#E4572E] py-5 text-[#F5F0E6]">
      <div className="marquee-track">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} aria-hidden={item !== 0} className="flex shrink-0 items-center gap-8 px-4">
            <span className="display-font text-3xl italic md:text-5xl">{hero.badge}</span>
            <span className="text-2xl">✳</span>
          </div>
        ))}
      </div>
    </section>
  );
}
