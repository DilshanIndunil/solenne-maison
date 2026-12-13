"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CHIPS = ["Peptides 5%", "HA 2%", "Ceramide NP", "Alpine algae"] as const;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Verbatim Ondine Ingredient band — Progressive Blur + Glass + OndineReveal x(e):
 * - Scroll-scrubbed inset expansion (`ct` / `x(e)`):
 *   clip-path scrubs continuously from inset(9% 7% 9% 7% round 18px) -> inset(0% 0% 0% 0% round 0px)
 *   as section scrolls from 0.98vh to 0.32vh (rAF lerp 0.12)
 * - Inner 118% tall serum-on-water photo glides with ±8% vertical parallax (rAF lerp 0.12)
 * - 6-layer progressive Gradient Blur at bottom edge (strength 1.4px doubling: 1.4..44.8px + white tint 0.85)
 * - Frosted Glass Card pinned bottom-left (rounded 28px, blur 14px, rgba(255,255,255,0.5), scale 0.96->1, y 56->0, 1.4s, delay 150ms)
 * - Staggered Ingredient Chips (scale 0.9->1, y 12->0, delay 600ms, 1.0s)
 */
export function IngredientBand() {
  const secRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const sec = secRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!sec) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      if (frame) frame.style.clipPath = "inset(0% 0% 0% 0% round 0px)";
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(sec);

    // Exact OndineReveal x(e): clip inset(9% 7% 9% 7% round 18px) -> inset(0%) over [0.98vh, 0.32vh] + ±8% parallax
    let clipT = -1;
    let parT = -1;
    let rafId = 0;
    let active = false;

    const tick = () => {
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      const rawClip = clamp((vh * 0.98 - rect.top) / Math.max(1, vh * (0.98 - 0.32)), 0, 1);
      clipT = clipT < 0 ? rawClip : clipT + (rawClip - clipT) * 0.12;
      if (frame) {
        const vInset = lerp(9, 0, clipT).toFixed(2);
        const hInset = lerp(7, 0, clipT).toFixed(2);
        const rad = lerp(18, 0, clipT).toFixed(1);
        frame.style.clipPath = `inset(${vInset}% ${hInset}% ${vInset}% ${hInset}% round ${rad}px)`;
      }

      const rawPar = clamp((vh - rect.top) / Math.max(1, vh * 2), 0, 1);
      parT = parT < 0 ? rawPar : parT + (rawPar - parT) * 0.12;
      if (img) {
        const yPct = -8 + 16 * parT;
        img.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
      }

      if (active) rafId = window.requestAnimationFrame(tick);
    };

    const pObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !active) {
          active = true;
          rafId = window.requestAnimationFrame(tick);
        } else if (!entry.isIntersecting && active) {
          active = false;
          window.cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "25% 0px 25% 0px" }
    );
    pObs.observe(sec);
    tick();

    return () => {
      obs.disconnect();
      pObs.disconnect();
      active = false;
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const layers = 6;
  const strength = 1.4;

  return (
    <section
      ref={secRef}
      aria-label="Water first. Then science."
      data-ingredient-band="true"
      data-in-view={inView ? "true" : "false"}
      className="relative w-full bg-white"
    >
      <div
        ref={frameRef}
        data-ingredient-clip="true"
        style={{
          clipPath: "inset(9% 7% 9% 7% round 18px)",
          willChange: "clip-path",
        }}
        className="relative flex min-h-[680px] w-full items-end overflow-hidden bg-[#f7f6f3] py-12 sm:min-h-[760px] sm:py-16 lg:h-[860px]"
      >
        {/* Full-bleed luminous amber serum on wet rippling marble (118% tall ±8% parallax) */}
        <img
          ref={imgRef}
          src="/images/ingredient-water-band.jpg"
          alt="Solenne Renewal Serum standing in rippling water on white marble"
          style={{ height: "118%", top: "-9%" }}
          className="pointer-events-none absolute left-0 w-full object-cover object-center will-change-transform"
        />

        {/* Verbatim Ondine 6-Layer Progressive Gradient Blur (edge: bottom, strength: 1.4, tint: #FFFFFF 0.85) */}
        <div
          aria-hidden="true"
          data-progressive-blur="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] overflow-hidden"
        >
          {Array.from({ length: layers }, (_, idx) => {
            const blurPx = Math.min(96, strength * Math.pow(2, idx));
            const stop = 100 * (1 - (idx + 1) / layers);
            const nextStop = stop + 100 / layers;
            const mask = `linear-gradient(to top, rgba(0,0,0,1) ${stop.toFixed(1)}%, rgba(0,0,0,0) ${nextStop.toFixed(1)}%)`;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  inset: 0,
                  backdropFilter: `blur(${blurPx.toFixed(2)}px)`,
                  WebkitBackdropFilter: `blur(${blurPx.toFixed(2)}px)`,
                  maskImage: mask,
                  WebkitMaskImage: mask,
                }}
              />
            );
          })}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, #ffffff 0%, transparent 100%)",
              opacity: 0.85,
            }}
          />
        </div>

        {/* Bottom-left Frosted Glass Card (rounded 28px, blur 14px, scale 0.96 -> 1, y 56 -> 0, 1.4s, delay 150ms) */}
        <div className="container-maison relative z-10">
          <div
            data-ingredient-glass-card="true"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.56)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255, 255, 255, 0.9)",
              boxShadow: "0 20px 50px rgba(26, 20, 15, 0.08)",
              opacity: inView ? 1 : 0.001,
              transform: inView
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 56px, 0) scale(0.96)",
              transition:
                "opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1) 150ms, transform 1.4s cubic-bezier(0.22, 1, 0.36, 1) 150ms",
              willChange: "opacity, transform",
            }}
            className="max-w-[460px] rounded-[28px] p-8 sm:p-10"
          >
            <h2 className="font-serif-display text-[clamp(2.3rem,4.4vw,3.5rem)] font-extralight leading-[1.02] tracking-[-0.02em] text-[#1a1a1a]">
              Water first.
              <br />
              Then science.
            </h2>

            <p className="mt-5 text-[14px] leading-relaxed text-[#5c5953] sm:text-[15px]">
              Every formula starts as 70%+ water-binding actives — hyaluronic acid,
              glycerin, panthenol — so actives arrive already hydrated.
            </p>

            {/* Staggered Ingredient Chips (scale 0.9 -> 1, y 12 -> 0, delay 600ms, 1.0s) */}
            <div
              data-ingredient-chips="true"
              style={{
                opacity: inView ? 1 : 0.001,
                transform: inView
                  ? "translate3d(0, 0, 0) scale(1)"
                  : "translate3d(0, 12px, 0) scale(0.9)",
                transition:
                  "opacity 1s cubic-bezier(0.22, 1, 0.36, 1) 600ms, transform 1s cubic-bezier(0.22, 1, 0.36, 1) 600ms",
                willChange: "opacity, transform",
              }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#1a1a1a]/15 bg-white/60 px-3.5 py-1.5 text-[12px] font-normal text-[#1a1a1a]"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/ingredients"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#1a1a1a] transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#7a7670]"
              >
                <span className="underline decoration-[#1a1a1a]/80 underline-offset-[4px]">
                  Explore the ingredient index
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
