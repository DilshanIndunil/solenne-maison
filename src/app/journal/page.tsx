import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { JOURNAL_ESSAYS } from "@/data/solenne";

export const metadata: Metadata = {
  title: "Journal",
  description: "Seven editorial essays on clinical formulation, skin barrier health, and quieter routines.",
};

export default function JournalPage() {
  return (
    <section className="bg-white pb-24 pt-[124px]">
      <div className="container-maison">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
          Journal (07)
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-[1.06] text-[#1a1a1a]">
          Notes from the <span className="italic">laboratory.</span>
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {JOURNAL_ESSAYS.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#f7f6f3]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.12em] text-[#7a7670]">
                {post.category} · {post.date} · {post.readTime}
              </p>
              <h2 className="font-serif-display mt-2 text-[22px] leading-snug text-[#1a1a1a] group-hover:underline">
                {post.title}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#7a7670]">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
