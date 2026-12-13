import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_ESSAYS } from "@/data/solenne";

export function generateStaticParams() {
  return JOURNAL_ESSAYS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_ESSAYS.find((p) => p.slug === slug);
  if (!post) return { title: "Essay Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = JOURNAL_ESSAYS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="bg-white pb-24 pt-[124px]">
      <div className="container-maison max-w-[760px]">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-[13px] text-[#7a7670] hover:text-[#1a1a1a]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Journal</span>
        </Link>

        <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-[#7a7670]">
          {post.category} · {post.date} · {post.readTime}
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.2rem,4.5vw,3.4rem)] font-light leading-[1.1] text-[#1a1a1a]">
          {post.title}
        </h1>

        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#f7f6f3]">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="mt-10 space-y-5 text-[16px] leading-relaxed text-[#7a7670]">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
