import type { Metadata } from "next";
import React from "react";
import { CollectionGrid } from "@/components/CollectionGrid";

export const metadata: Metadata = {
  title: "Collection",
  description: "Explore all six fragrance-free clinical skincare formulas from Solenne.",
};

export default function CollectionPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
          Collection (06)
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5vw,4rem)] font-light leading-[1.04] text-[#1a1a1a]">
          Six formulas. <span className="italic">Nothing more.</span>
        </h1>
        <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#7a7670]">
          Every formula is fragrance-free, dermatologist-tested, and backed by
          published 28-day clinical measurements.
        </p>
        <CollectionGrid />
      </div>
    </section>
  );
}
