"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { beforeAfter } from "@/data/content";

export default function BeforeAfter() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [position, setPosition] = useState(50);

  const currentCase = beforeAfter.cases[caseIndex];

  return (
    <section className="py-28 md:py-36">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label mb-6">04 / {beforeAfter.eyebrow}</p>
            <h2 className="display-font max-w-3xl text-[clamp(3rem,6vw,6rem)] leading-[0.95]">{beforeAfter.heading}</h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-black/60">
            Explore the details. Drag the slider to compare both sides.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DED0]">
              <Image
                src={currentCase.before}
                alt={`${currentCase.alt} - before`}
                fill
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />

              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
                <Image
                  src={currentCase.after}
                  alt={`${currentCase.alt} - comparison`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute bottom-0 top-0 z-10 w-px bg-white" style={{ left: `${position}%` }}>
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow">
                  ↔
                </div>
              </div>

              <span className="absolute left-5 top-5 bg-black/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-white">
                After
              </span>

              <span className="absolute right-5 top-5 bg-black/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-white">
                Before
              </span>

              <input
                type="range"
                min="0"
                max="100"
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                aria-label="Compare before and after images"
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-black/50">
              <span>AFTER</span>
              <span>DRAG TO COMPARE</span>
              <span>BEFORE</span>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-black pt-7 lg:border-t-0 lg:pt-0">
            <div>
              <p className="section-label">THE TRANSFORMATION</p>

              <h3 className="display-font mt-5 text-4xl">{currentCase.label}</h3>

              <p className="mt-3 text-sm text-black/50">{currentCase.treatment}</p>
            </div>

            <div className="mt-12">
              <p className="section-label mb-5">EXPLORE CASES</p>

              <div className="flex flex-wrap gap-3">
                {beforeAfter.cases.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCaseIndex(index);
                      setPosition(50);
                    }}
                    aria-pressed={caseIndex === index}
                    className={`rounded-full border px-5 py-3 text-xs transition-colors ${
                      caseIndex === index
                        ? "border-black bg-black text-white"
                        : "border-black/30 hover:bg-black hover:text-white"
                    }`}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
