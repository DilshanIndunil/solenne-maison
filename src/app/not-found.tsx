import type { Metadata } from "next";
import React from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found at Solenne.",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-white pb-24 pt-[124px]">
      <div className="container-maison max-w-[540px] text-center">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#7a7670]">
          404
        </p>
        <h1 className="font-serif-display mt-3 text-[44px] font-light text-[#1a1a1a]">
          Page not <span className="italic">found.</span>
        </h1>
        <p className="mt-4 text-[15px] text-[#7a7670]">
          Return to the Maison homepage to explore our six clinical formulas.
        </p>
        <div className="mt-7">
          <Link href="/" className="btn-pill-dark">
            Return to Solenne
          </Link>
        </div>
      </div>
    </section>
  );
}
