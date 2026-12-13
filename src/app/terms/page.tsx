import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/solenne";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Maison consultation and clinical product terms for ${BRAND.name}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison max-w-[740px]">
        <h1 className="font-serif-display text-[38px] font-light text-[#1a1a1a]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-[#7a7670]">
          All {BRAND.name} formulas are dermatologically tested and fragrance
          free. Complimentary consultations may be rescheduled at any time via
          your Maison concierge.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-pill-outline">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
