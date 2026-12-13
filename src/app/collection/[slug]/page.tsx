import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FORMULAS } from "@/data/solenne";

export function generateStaticParams() {
  return FORMULAS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = FORMULAS.find((x) => x.slug === slug);
  if (!f) return { title: "Formula Not Found" };
  return {
    title: `${f.name} — ${f.type}`,
    description: f.shortDesc,
  };
}

export default async function FormulaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = FORMULAS.find((x) => x.slug === slug);
  if (!f) notFound();

  return (
    <section className="bg-white pb-24 pt-[120px]">
      <div className="container-maison">
        <Link
          href="/collection"
          className="inline-flex items-center gap-2 text-[13px] text-[#7a7670] hover:text-[#1a1a1a]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Collection</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#f7f6f3]">
              <img
                src={f.image}
                alt={f.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
              Formula {f.num} · {f.badge} · {f.size}
            </p>
            <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,4.5vw,3.6rem)] font-light leading-[1.06] text-[#1a1a1a]">
              {f.name}
            </h1>
            <p className="mt-2 text-[18px] font-medium text-[#1a1a1a]">
              {f.price}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-[#7a7670]">
              {f.shortDesc}
            </p>

            <div className="mt-6 rounded-[10px] border border-[#e8e6e1] bg-[#f7f6f3] p-4 text-[13px] text-[#1a1a1a]">
              <span className="font-medium">Published Clinical Result:</span>{" "}
              {f.clinicalNote}
            </div>

            <div className="mt-8 divide-y divide-[#e8e6e1] border-t border-b border-[#e8e6e1]">
              {f.keyActives.map((act) => (
                <div key={act.num} className="flex gap-5 py-4">
                  <span className="text-[12px] text-[#7a7670]">{act.num}</span>
                  <div>
                    <p className="text-[14px] font-medium text-[#1a1a1a]">
                      {act.title}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#7a7670]">
                      {act.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[13px] text-[#7a7670]">
              <span className="font-medium text-[#1a1a1a]">Ritual:</span>{" "}
              {f.ritual}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-pill-dark">
                <span>Book a skin consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/ingredients" className="btn-pill-outline">
                View ingredient glossary
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
