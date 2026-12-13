import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MAISONS } from "@/data/solenne";

export const metadata: Metadata = {
  title: "About",
  description: "Four years in Geneva to formulate six fragrance-free clinical essentials.",
};

export default function AboutPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison max-w-[860px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
          About Solenne
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5vw,4rem)] font-light leading-[1.06] text-[#1a1a1a]">
          Fewer steps, <span className="italic">more certainty.</span>
        </h1>
        <p className="mt-6 text-[16px] leading-relaxed text-[#7a7670]">
          Solenne was created in Geneva by biochemists and quiet-design thinkers
          who grew tired of twelve-step routines and perfumed serums. Every one
          of our six formulas is fragrance-free, cold-processed for weightless
          absorption, and validated through independent 28-day clinical panels.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {MAISONS.map((m) => (
            <div
              key={m.city}
              className="rounded-[12px] border border-[#e8e6e1] bg-[#f7f6f3] p-6"
            >
              <h2 className="font-serif-display text-[22px] text-[#1a1a1a]">
                {m.city}
              </h2>
              <p className="mt-2 text-[13px] text-[#7a7670]">{m.address}</p>
              <p className="mt-1 text-[12px] text-[#7a7670]">{m.hours}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/collection" className="btn-pill-dark">
            <span>Explore the six formulas</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
