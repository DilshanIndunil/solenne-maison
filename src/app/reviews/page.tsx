import type { Metadata } from "next";
import React from "react";
import { CLINICAL_REVIEWS } from "@/data/solenne";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Verified client impressions across our Zurich, Paris, and Tokyo Maisons.",
};

export default function ReviewsPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
          Client Reviews
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.06] text-[#1a1a1a]">
          Verified <span className="italic">impressions.</span>
        </h1>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLINICAL_REVIEWS.map((r) => (
            <article
              key={r.author}
              className="flex flex-col justify-between rounded-[12px] border border-[#e8e6e1] bg-[#f7f6f3] p-8"
            >
              <p className="font-serif-display text-[22px] leading-relaxed text-[#1a1a1a]">
                “{r.quote}”
              </p>
              <div className="mt-6 border-t border-[#e8e6e1] pt-4 text-[13px]">
                <p className="font-medium text-[#1a1a1a]">
                  {r.author} · {r.city}
                </p>
                <p className="text-[#7a7670]">{r.product}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
