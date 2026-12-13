import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FORMULAS, JOURNAL_ESSAYS } from "@/data/solenne";
import { CollectionGrid } from "@/components/CollectionGrid";
import { EditorialReveal, HeroCharReveal } from "@/components/HeroCharReveal";
import { ScrollManifesto } from "@/components/ScrollManifesto";
import { HeroScrollZoom } from "@/components/HeroScrollZoom";
import { OdometerStat } from "@/components/OdometerStat";
import { FormulaIndexTable } from "@/components/FormulaIndexTable";
import { RitualStack } from "@/components/RitualStack";
import { CurtainRevealImage } from "@/components/CurtainRevealImage";
import { IngredientBand } from "@/components/IngredientBand";
import { ReviewsMasonry } from "@/components/ReviewsMasonry";

const RITUAL_STEPS = [
  {
    roman: "I — Cleanse",
    num: "01",
    eyebrow: "STEP I / III",
    title: "Cleanse.",
    copy: "Low-pH amino-acid gel that lifts daily SPF while leaving the moisture barrier completely quiet.",
    formula: FORMULAS[2],
  },
  {
    roman: "II — Treat",
    num: "02",
    eyebrow: "STEP II / III",
    title: "Treat.",
    copy: "Three drops, pressed in. Five peptides and dual-weight hyaluronic acid, working in silence.",
    formula: FORMULAS[0],
  },
  {
    roman: "III — Protect",
    num: "03",
    eyebrow: "STEP III / III",
    title: "Protect.",
    copy: "Sheer non-nano zinc oxide fluid that vanishes into every tone with a calm satin finish.",
    formula: FORMULAS[3],
  },
] as const;

export default function HomePage() {
  const heroFormula = FORMULAS[0];

  return (
    <>
      {/* 01 — EDITORIAL SERIF HERO (CHAR BLUR + IRIS CLIP-PATH + SCROLL ZOOM + SCROLL CUE) */}
      <section className="bg-white pb-16 pt-[112px] sm:pb-24 sm:pt-[124px]">
        <div className="container-maison">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <HeroCharReveal />
            </div>

            <EditorialReveal
              trigger="mount"
              delayMs={450}
              y={24}
              durationMs={1150}
              className="lg:col-span-4 lg:pt-4"
            >
              <p className="max-w-[300px] text-[15px] leading-relaxed text-[#7a7670]">
                Clinical actives, poured into textures that feel like nothing at
                all. Fewer steps, more certainty.
              </p>
              <div className="mt-6">
                <Link href="/collection" className="btn-pill-dark">
                  <span>Discover the collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </EditorialReveal>
          </div>

          <HeroScrollZoom
            slug={heroFormula.slug}
            name={heroFormula.name}
            type={heroFormula.type}
            size={heroFormula.size}
            price={heroFormula.price}
          />
        </div>
      </section>

      {/* 02 — FULL-WIDTH SCROLL MANIFESTO + 3 STAGGERED CLINICAL NUMBERS (ONDINE FRAME-02 & 03) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-maison">
          <ScrollManifesto />

          <div className="mt-16 grid grid-cols-1 gap-10 sm:mt-20 sm:grid-cols-3 sm:gap-12">
            <EditorialReveal y={28} delayMs={0} durationMs={1000} ease="cubic-bezier(0.22, 1, 0.36, 1)">
              <OdometerStat target={6} label="formulas, no more" />
            </EditorialReveal>
            <EditorialReveal y={28} delayMs={100} durationMs={1000} ease="cubic-bezier(0.22, 1, 0.36, 1)">
              <OdometerStat target={0} label="fragrance, ever" />
            </EditorialReveal>
            <EditorialReveal y={28} delayMs={200} durationMs={1000} ease="cubic-bezier(0.22, 1, 0.36, 1)">
              <OdometerStat target={100} suffix="%" label="published clinicals" />
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 03 — SIGNATURE SPOTLIGHT — STICKY 820px CURTAIN-REVEAL BOTTLE + PARALLAX + STAGGERED BENEFITS */}
      <section className="bg-white pb-24 pt-12 sm:pb-36 sm:pt-16 lg:pb-[200px]">
        <div className="container-maison grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20 xl:gap-[112px]">
          <div className="lg:sticky lg:top-[110px] lg:col-span-6">
            <CurtainRevealImage
              src={heroFormula.image}
              alt={heroFormula.name}
              className="aspect-[3/4] w-full bg-[#f7f6f3] lg:h-[820px] lg:aspect-auto"
            />
          </div>

          <div className="lg:col-span-6 lg:pt-2 lg:pb-16">
            <EditorialReveal y={24} durationMs={1150}>
              <h2 className="font-serif-display text-[clamp(3.6rem,6.8vw,6.8rem)] font-extralight leading-[0.92] tracking-[-0.04em] text-[#1a1a1a]">
                Renewal
                <span className="block italic">Serum.</span>
              </h2>
              <p className="mt-8 max-w-[460px] text-[15px] leading-[1.65] text-[#7a7670] sm:text-[16px]">
                {heroFormula.shortDesc}
              </p>
            </EditorialReveal>

            <div className="mt-12 divide-y divide-[#e8e6e1] border-t border-b border-[#e8e6e1]">
              {heroFormula.keyActives.map((act, idx) => (
                <EditorialReveal
                  key={act.num}
                  y={24}
                  delayMs={idx * 110}
                  durationMs={1150}
                >
                  <div className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-start sm:gap-4">
                    <span className="text-[11px] text-[#7a7670] sm:col-span-1 sm:pt-1.5">
                      {act.num}
                    </span>
                    <p className="font-serif-display text-[24px] font-extralight leading-[1.2] text-[#1a1a1a] sm:col-span-5 sm:text-[26px]">
                      {act.title}
                    </p>
                    <p className="text-[13px] leading-relaxed text-[#7a7670] sm:col-span-6 sm:pt-1">
                      {act.detail}
                    </p>
                  </div>
                </EditorialReveal>
              ))}
            </div>

            <EditorialReveal y={24} delayMs={120} durationMs={1150}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link href="/contact" className="btn-pill-dark">
                  <span>Book a consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/about"
                  className="solenne-link-muted text-[13px]"
                >
                  or find it in our Maisons
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 04 — COLLECTION INDEX — HOVER REVEAL TABLE (WITH 180x225 3° SPRING CURSOR CARD) */}
      <section className="border-t border-[#e8e6e1] bg-white py-20 sm:py-28">
        <div className="container-maison">
          <EditorialReveal y={24} durationMs={1150}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="font-serif-display text-[clamp(2.5rem,5vw,4.3rem)] font-extralight leading-[1.04] tracking-[-0.02em] text-[#1a1a1a]">
                Six formulas.{" "}
                <span className="italic text-[#b5b1aa]">Nothing more.</span>
              </h2>
            </div>
          </EditorialReveal>

          <FormulaIndexTable />

          <EditorialReveal y={24} durationMs={1150}>
            <div className="mt-8">
              <Link
                href="/collection"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#1a1a1a] transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#7a7670]"
              >
                <span className="border-b border-current pb-0.5">View all</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 05 — QUIET BESTSELLERS — 4-COL STAGGER + CMS FILTER TABS */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-maison">
          <CollectionGrid showHeader fourCol />
        </div>
      </section>

      {/* 06 — RITUAL — SCROLL STACK DECK (HEADER + 3 STICKY SCALE-DOWN PARALLAX CARDS) */}
      <section className="border-t border-[#e8e6e1] bg-[#f7f6f3] py-20 sm:py-28">
        <RitualStack steps={RITUAL_STEPS} />
      </section>

      {/* 07 — PROOF — ODOMETER COUNTERS (93% · 68% · 2× VERBATIM VERTICAL DRUMS) */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-maison">
          <EditorialReveal y={24} durationMs={1150}>
            <p className="text-[12px] text-[#7a7670]">
              32 participants, 4 weeks — assessed by an independent lab, Geneva.
            </p>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#e8e6e1] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <EditorialReveal
              y={28}
              delayMs={0}
              durationMs={1000}
              ease="cubic-bezier(0.22, 1, 0.36, 1)"
              className="py-8 sm:py-2 sm:pr-10"
            >
              <OdometerStat
                target={93}
                suffix="%"
                label="saw visibly plumper skin"
                variant="hero"
              />
            </EditorialReveal>

            <EditorialReveal
              y={28}
              delayMs={100}
              durationMs={1000}
              ease="cubic-bezier(0.22, 1, 0.36, 1)"
              className="py-8 sm:px-10 sm:py-2"
            >
              <OdometerStat
                target={68}
                suffix="%"
                label="more hydration in 15 minutes"
                variant="hero"
              />
            </EditorialReveal>

            <EditorialReveal
              y={28}
              delayMs={200}
              durationMs={1000}
              ease="cubic-bezier(0.22, 1, 0.36, 1)"
              className="py-8 sm:py-2 sm:pl-10"
            >
              <OdometerStat
                target={2}
                suffix="×"
                label="measured skin bounce"
                variant="hero"
              />
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 08 — INGREDIENT BAND — 6-LAYER PROGRESSIVE BLUR + FROSTED GLASS CARD (ONDINE FRAME-12) */}
      <IngredientBand />

      {/* 09 — REVIEWS — 8-TILE 4-COL MASONRY + CLICKABLE LIGHTBOX (ONDINE FRAME-13 & 14) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-maison">
          <EditorialReveal y={24} durationMs={1150}>
            <h2 className="font-serif-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-extralight leading-[1.06] tracking-[-0.02em] text-[#1a1a1a]">
              12,400 reviews, 4.9 out of 5.
            </h2>
          </EditorialReveal>

          <ReviewsMasonry />
        </div>
      </section>

      {/* 10 — JOURNAL — "Slow reads on skin." HEADER + STAGGERED EDITORIAL CARDS (ONDINE FRAME-14 & 15) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-maison">
          <EditorialReveal y={24} durationMs={1150}>
            <h2 className="font-serif-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-extralight leading-[1.06] tracking-[-0.02em] text-[#1a1a1a]">
              Slow reads on skin.
            </h2>
          </EditorialReveal>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-3">
            {JOURNAL_ESSAYS.slice(1, 4).map((post, idx) => (
              <EditorialReveal
                key={post.slug}
                y={32}
                delayMs={idx * 100}
                durationMs={1150}
              >
                <Link
                  href={`/journal/${post.slug}`}
                  className="solenne-journal-card group flex flex-col"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#f7f6f3] ${
                      idx === 1 ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <h3 className="font-serif-display mt-5 text-[26px] font-extralight leading-[1.2] tracking-[-0.01em] text-[#1a1a1a] transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#7a7670]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
                    {post.category} · {post.readTime}
                  </p>
                </Link>
              </EditorialReveal>
            ))}
          </div>

          <EditorialReveal y={24} durationMs={1150}>
            <div className="mt-10">
              <Link
                href="/journal"
                className="inline-block border-b border-[#1a1a1a] pb-0.5 text-[13px] font-medium text-[#1a1a1a] transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#7a7670] hover:text-[#7a7670]"
              >
                All notes
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
}
