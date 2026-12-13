"use client";

import React, { useEffect, useRef } from "react";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

/**
 * Verbatim Ondine Velocity Wordmark (function Xn in toplevel-deps.D8O5Ih3B.mjs):
 * - Giant full-width Newsreader wordmark (letter-spacing: -0.08em, line-height: 0.8em)
 * - Tracks scroll progress across [start end -> end end]: drifts vertically y: +48px -> 0px (drift * 0.8)
 * - Subtle scroll-velocity lean (skewX clamped to ±6deg, smoothly spring-damped back to 0deg)
 */
export function VelocityWordmark({
  text,
  drift = 60,
  maxSkew = 6,
}: {
  text: string;
  drift?: number;
  maxSkew?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startOffset = Math.max(20, drift * 0.8);
    let currentY = startOffset;
    let targetY = startOffset;
    let currentSkew = 0;
    let targetSkew = 0;
    let lastScrollY = window.scrollY;
    let lastScrollT = performance.now();
    let rafId = 0;

    const computeTargetY = () => {
      const el = wrapRef.current;
      if (!el) return startOffset;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 when wordmark top enters bottom of viewport, 1 when wordmark bottom reaches bottom of viewport
      const p = clamp((vh - rect.top) / Math.max(1, rect.height), 0, 1);
      return startOffset * (1 - p);
    };

    const apply = () => {
      if (textRef.current) {
        textRef.current.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0) skewX(${currentSkew.toFixed(2)}deg)`;
      }
    };

    targetY = computeTargetY();
    currentY = targetY;
    apply();

    const tick = () => {
      currentY += (targetY - currentY) * 0.14;
      targetSkew *= 0.84;
      currentSkew += (targetSkew - currentSkew) * 0.18;
      apply();

      if (
        Math.abs(targetY - currentY) > 0.08 ||
        Math.abs(currentSkew) > 0.03 ||
        Math.abs(targetSkew) > 0.03
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentY = targetY;
        currentSkew = 0;
        targetSkew = 0;
        apply();
        rafId = 0;
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(8, now - lastScrollT);
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      lastScrollT = now;

      const vel = (dy / dt) * 16; // px per 60fps frame
      targetSkew = clamp(vel * 0.12, -maxSkew, maxSkew);
      targetY = computeTargetY();

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [drift, maxSkew]);

  return (
    <div
      ref={wrapRef}
      data-velocity-wordmark="true"
      className="relative mt-14 w-full overflow-visible"
    >
      <p
        ref={textRef}
        aria-hidden="true"
        className="font-serif-display m-0 block w-full select-none whitespace-nowrap text-center text-[clamp(4.6rem,20vw,18rem)] font-extralight leading-[0.82] tracking-[-0.06em] text-[#1a1a1a] will-change-transform"
      >
        {text}
      </p>
    </div>
  );
}
