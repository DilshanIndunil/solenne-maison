import type { Metadata } from "next";
import React from "react";
import { INGREDIENTS_GLOSSARY } from "@/data/solenne";

export const metadata: Metadata = {
  title: "Ingredients",
  description: "Full transparency into every clinical active inside Solenne's six formulas.",
};

export default function IngredientsPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison max-w-[900px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
          Clinical Glossary
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.06] text-[#1a1a1a]">
          Nothing your skin <span className="italic">doesn’t need.</span>
        </h1>
        <div className="mt-10 divide-y divide-[#e8e6e1] border-t border-b border-[#e8e6e1]">
          {INGREDIENTS_GLOSSARY.map((ing) => (
            <div
              key={ing.name}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-4">
                <h2 className="font-serif-display text-[21px] text-[#1a1a1a]">
                  {ing.name}
                </h2>
                <p className="mt-1 text-[12px] text-[#7a7670]">{ing.origin}</p>
              </div>
              <p className="text-[14px] leading-relaxed text-[#7a7670] sm:col-span-5">
                {ing.role}
              </p>
              <p className="text-[12px] font-medium text-[#1a1a1a] sm:col-span-3 sm:text-right">
                {ing.foundIn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
