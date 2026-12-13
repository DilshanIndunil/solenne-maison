"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialReveal } from "./HeroCharReveal";

interface RitualStepItem {
  num: string;
  roman: string;
  eyebrow: string;
  title: string;
  copy: string;
  formula: {
    slug: string;
    name: string;
    image: string;
  };
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

/**
 * Verbatim Ondine Ritual Sticky Stack:
 * - Card 0 (Cleanse.) scales 1 -> 0.93 (originY: 0, spring stiffness 120, damping 30) as Card 1 overlaps it
 * - Card 1 (Treat.) scales 1 -> 0.96 (originY: 0, spring stiffness 120, damping 30) as Card 2 overlaps it
 * - Card 2 (Protect.) stays 1.0 on top
 * - Each card photo carries subtle vertical parallax (-6% -> +6%) matching OndineReveal
 */
export function RitualStack({ steps }: { steps: readonly RitualStepItem[] }) {
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const targetScales = [0.93, 0.96, 1.0];
    const springs = steps.map(() => ({ s: 1, v: 0, t: 1 }));
    let rafId = 0;
    let lastT = performance.now();

    const readTargets = () => {
      const vh = window.innerHeight || 900;
      const isDesktop = window.innerWidth >= 1024;
      for (let i = 0; i < steps.length; i++) {
        const nextCard = cardRefs.current[i + 1];
        if (!isDesktop || !nextCard || i >= 2) {
          springs[i].t = 1;
        } else {
          const nextRect = nextCard.getBoundingClientRect();
          // Progress 0 when nextCard enters bottom of viewport, 1 when nextCard reaches sticky top (~114px)
          const p = clamp((vh - nextRect.top) / Math.max(1, vh - 114), 0, 1);
          springs[i].t = 1 - (1 - targetScales[i]) * p;
        }

        // Subtle image vertical parallax matching OndineReveal (-6% -> +6%)
        const card = cardRefs.current[i];
        const img = imgRefs.current[i];
        if (card && img) {
          const r = card.getBoundingClientRect();
          const p = clamp((vh - r.top) / Math.max(1, vh + r.height), 0, 1);
          const py = -6 + 12 * p;
          img.style.transform = `translateY(${py.toFixed(2)}%)`;
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastT) / 1000));
      lastT = now;
      let moving = false;

      for (let i = 0; i < steps.length; i++) {
        const sp = springs[i];
        const force = -120 * (sp.s - sp.t) - 30 * sp.v;
        sp.v += force * dt;
        sp.s += sp.v * dt;
        if (Math.abs(sp.s - sp.t) > 0.0004 || Math.abs(sp.v) > 0.0004) {
          moving = true;
        } else {
          sp.s = sp.t;
          sp.v = 0;
        }
        const el = cardRefs.current[i];
        if (el) {
          el.style.transform = `scale(${sp.s.toFixed(4)})`;
        }
      }

      if (moving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      readTargets();
      if (!rafId) {
        lastT = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    readTargets();
    springs.forEach((sp, i) => {
      sp.s = sp.t;
      const el = cardRefs.current[i];
      if (el) el.style.transform = `scale(${sp.s.toFixed(4)})`;
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps]);

  return (
    <div className="container-maison" data-ritual-section="true">
      {/* Verbatim Ondine Ritual Section Header (frame-07: "The ritual, in three.") */}
      <EditorialReveal className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
        <h2 className="font-serif-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extralight leading-[1.02] tracking-[-0.02em] text-[#1a1a1a]">
          The ritual, <span className="italic text-[#b5b1aa]">in three.</span>
        </h2>
        <p className="text-[13px] leading-relaxed text-[#7a7670] sm:text-right">
          Morning and evening.
          <br />
          Under four minutes, start to finish.
        </p>
      </EditorialReveal>

      <div className="space-y-8">
        {steps.map((step, idx) => (
          <article
            key={step.num}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            data-ritual-card={idx}
            style={{
              top: `${110 + idx * 14}px`,
              transformOrigin: "50% 0%",
              boxShadow: "0px -12px 20px 0px rgba(0, 0, 0, 0.05)",
            }}
            className="grid grid-cols-1 overflow-hidden border border-[#e8e6e1] bg-white will-change-transform lg:sticky lg:h-[640px] lg:grid-cols-12"
          >
            <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#efede9] lg:col-span-5 lg:aspect-auto lg:h-full">
              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={step.formula.image}
                alt={step.title}
                style={{ height: "116%", top: "-8%" }}
                className="absolute left-0 w-full object-cover object-center will-change-transform"
              />
            </div>

            <EditorialReveal
              y={24}
              delayMs={100}
              durationMs={1150}
              className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7"
            >
            <div className="flex items-center justify-between text-[13px] text-[#7a7670]">
              <span className="font-serif-display text-[17px] text-[#1a1a1a]">
                {step.roman}
              </span>
              <span>{step.num}</span>
            </div>

            <div className="my-12">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#7a7670]">
                {step.eyebrow}
              </p>
              <h3 className="font-serif-display mt-3 text-[clamp(3.2rem,6vw,5.4rem)] font-light leading-[0.96] tracking-[-0.02em] text-[#1a1a1a]">
                {step.title}
              </h3>
              <p className="mt-5 max-w-[380px] text-[15px] leading-relaxed text-[#7a7670]">
                {step.copy}
              </p>
            </div>

            <Link
              href={`/collection/${step.formula.slug}`}
              className="group inline-flex items-center gap-4 self-start"
            >
              <img
                src={step.formula.image}
                alt={step.formula.name}
                className="h-[64px] w-[54px] bg-[#f7f6f3] object-cover"
              />
              <div>
                <p className="font-serif-display text-[17px] text-[#1a1a1a]">
                  {step.formula.name}
                </p>
                <span className="mt-0.5 inline-flex items-center gap-1 text-[12px] font-medium text-[#1a1a1a] transition-opacity group-hover:opacity-65">
                  <span>Discover</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            </EditorialReveal>
          </article>
        ))}
      </div>
    </div>
  );
}
