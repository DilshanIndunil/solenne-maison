import type { Metadata } from "next";
import React from "react";
import { BRAND, MAISONS } from "@/data/solenne";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Contact & Consultations",
  description: `Book a complimentary skin consultation at our Zurich, Paris, or Tokyo Maisons, or contact ${BRAND.name}.`,
};

export default function ContactPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
            Complimentary · Maisons (03)
          </p>
          <h1 className="font-serif-display mt-3 text-[clamp(2.3rem,4.5vw,3.4rem)] font-light leading-[1.06] text-[#1a1a1a]">
            Book a <span className="italic">skin consultation.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#7a7670]">
            Meet one-to-one with a Solenne skin specialist in Zurich, Paris,
            Tokyo, or virtually to simplify your daily routine.
          </p>

          <div className="mt-8 divide-y divide-[#e8e6e1] border-t border-b border-[#e8e6e1]">
            {MAISONS.map((m) => (
              <div key={m.city} className="py-4 text-[14px]">
                <p className="font-serif-display text-[19px] text-[#1a1a1a]">
                  {m.city}
                </p>
                <p className="mt-1 text-[#7a7670]">{m.address}</p>
                <p className="text-[12px] text-[#7a7670]">
                  {m.hours} · {m.phone}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
