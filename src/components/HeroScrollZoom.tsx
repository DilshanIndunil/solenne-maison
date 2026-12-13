"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface HeroScrollZoomProps {
  slug: string;
  name: string;
  type: string;
  size: string;
  price: string;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

/**
 * Verbatim Ondine Hero image — Scroll Zoom Reveal + OndineReveal y(e) + Scroll Cue:
 * - Mount iris clip-path open: inset(14% 12% 14% 12% round 18px) -> inset(0% 0% 0% 0% round 6px) (1900ms, delay 120ms, cubic-bezier(0.65, 0.05, 0.36, 1))
 * - Mount inner scale-down settle: CSS `scale` 1.28 -> 1.00 (2600ms, delay 120ms, cubic-bezier(0.22, 1, 0.36, 1))
 * - Scroll spring zoom on media container: scale 1.00 -> 1.12 (stiffness 200, damping 40, mass 1)
 * - Scroll vertical parallax on 114%-tall image: translateY 0% -> +8% (independent of `scale`!)
 * - Delayed frosted glass caption pill bottom-left + animated SCROLL cue Drop bottom-right
 */
export function HeroScrollZoom({
  slug,
  name,
  type,
  size,
  price,
}: HeroScrollZoomProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let current = 1;
    let target = 1;
    let vel = 0;
    let pySmooth = 0;
    let pyTarget = 0;
    let rafId = 0;
    let lastTime = performance.now();
    const stiffness = 200;
    const damping = 40;
    const mass = 1;

    const readTargets = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const pZoom = clamp((vh * 0.65 - rect.top) / Math.max(1, rect.height + vh * 0.4), 0, 1);
      target = 1 + pZoom * 0.12;

      const pPar = clamp(-rect.top / Math.max(1, vh), 0, 1);
      pyTarget = pPar * 8;
    };

    const apply = () => {
      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${current.toFixed(4)})`;
      }
      if (imgRef.current) {
        imgRef.current.style.transform = `translate3d(0, ${pySmooth.toFixed(2)}%, 0)`;
      }
    };

    readTargets();
    current = target;
    pySmooth = pyTarget;
    apply();

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      const force = -stiffness * (current - target) - damping * vel;
      vel += (force / mass) * dt;
      current += vel * dt;
      pySmooth += (pyTarget - pySmooth) * 0.12;

      if (
        Math.abs(current - target) < 0.0002 &&
        Math.abs(vel) < 0.0002 &&
        Math.abs(pySmooth - pyTarget) < 0.02
      ) {
        current = target;
        vel = 0;
        pySmooth = pyTarget;
        apply();
        rafId = 0;
        return;
      }
      apply();
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTargets();
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      data-hero-scroll-zoom="true"
      style={{
        opacity: revealed ? 1 : 0.001,
        clipPath: revealed
          ? "inset(0% 0% 0% 0% round 6px)"
          : "inset(14% 12% 14% 12% round 18px)",
        transition:
          "opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), clip-path 1.9s cubic-bezier(0.65, 0.05, 0.36, 1) 120ms",
        willChange: "clip-path, opacity",
      }}
      className="relative mt-10 aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-[#f7f6f3] sm:mt-12 sm:h-[580px] sm:aspect-auto lg:h-[640px]"
    >
      <div
        ref={mediaRef}
        data-hero-zoom-media="true"
        className="relative h-full w-full will-change-transform"
        style={{ transformOrigin: "50% 50%" }}
      >
        <picture className="block h-full w-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-mobile.jpg" />
          <img
            ref={imgRef}
            src="/images/hero-desktop.jpg"
            alt="Radiant luminous skin in crisp morning sunlight — Solenne Clinical Skincare"
            fetchPriority="high"
            style={{
              height: "114%",
              top: "-7%",
              scale: revealed ? "1" : "1.28",
              transition: "scale 2.6s cubic-bezier(0.22, 1, 0.36, 1) 120ms",
            }}
            className="absolute left-0 w-full object-cover object-center will-change-transform"
          />
        </picture>
      </div>

      {/* Bottom-left frosted caption pill */}
      <Link
        href={`/collection/${slug}`}
        style={{
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.6)",
          border: "1px solid rgba(255, 255, 255, 0.9)",
          opacity: revealed ? 1 : 0.001,
          transform: revealed ? "translateY(0px)" : "translateY(24px)",
          transition:
            "opacity 1.15s cubic-bezier(0.65, 0, 0.35, 1) 0.55s, transform 1.15s cubic-bezier(0.65, 0, 0.35, 1) 0.55s, background-color 0.35s ease",
        }}
        className="absolute bottom-5 left-5 inline-flex flex-wrap items-center gap-5 rounded-full px-5 py-3 text-[#1a1a1a] hover:bg-white/85 sm:bottom-8 sm:left-8"
      >
        <span className="font-serif-display text-[15px] font-light">{name}</span>
        <span className="text-[13px] text-[#7a7670]">
          {type} · {size} · {price}
        </span>
      </Link>

      {/* Verbatim Ondine Bottom-Right Animated Scroll Cue ("SCROLL" + 58px track + gliding Drop) */}
      <div
        aria-hidden="true"
        data-hero-scroll-cue="true"
        style={{
          opacity: revealed ? 1 : 0.001,
          transform: revealed ? "translateY(0px)" : "translateY(12px)",
          transition:
            "opacity 1s cubic-bezier(0.22, 1, 0.36, 1) 0.85s, transform 1s cubic-bezier(0.22, 1, 0.36, 1) 0.85s",
        }}
        className="pointer-events-none absolute right-6 bottom-6 hidden flex-col items-center gap-2.5 sm:right-8 sm:bottom-8 sm:flex"
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#1a1a1a]">
          SCROLL
        </span>
        <span className="relative block h-[58px] w-px overflow-hidden bg-[#1a1a1a]/20">
          <span className="solenne-scroll-drop absolute top-0 left-0 block h-[18px] w-px bg-[#1a1a1a]" />
        </span>
      </div>
    </div>
  );
}
