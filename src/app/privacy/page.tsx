import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/solenne";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy standards at ${BRAND.name}.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison max-w-[740px]">
        <h1 className="font-serif-display text-[38px] font-light text-[#1a1a1a]">
          Privacy Policy
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-[#7a7670]">
          {BRAND.name} collects only the details required to arrange your
          complimentary skin consultation and respond to enquiries. For privacy
          requests, write to{" "}
          <a href={`mailto:${BRAND.email}`} className="text-[#1a1a1a] underline">
            {BRAND.email}
          </a>
          .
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
