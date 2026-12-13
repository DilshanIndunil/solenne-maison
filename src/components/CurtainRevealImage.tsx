"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Verbatim Ondine OndineReveal.CaV4A5c7.mjs b(e) Curtain Reveal + 60fps Lerped Parallax:
 * - Outer unclipped container observed for reliable IntersectionObserver + scroll detection
 * - Inner container unveils bottom-to-top: inset(100% 0% 0% 0%) -> inset(0% 0% 0% 0%) (1600ms cubic-bezier(0.65, 0.05, 0.36, 1))
 * - Image uses independent CSS `scale` (1.12 -> 1.00 over 2200ms cubic-bezier(0.22, 1, 0.36, 1))
 * - Image `transform` (translate3d) has ZERO CSS transition so 60fps rAF lerp (0.12) vertical parallax (-6% -> +6%) glides cleanly
 */
export function CurtainRevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  parallaxPct = 6,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallaxPct?: number;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const img = imgRef.current;
    if (!outer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    let didReveal = false;
    const triggerReveal = () => {
      if (didReveal) return;
      didReveal = true;
      setRevealed(true);
    };

    const checkVisible = () => {
      const r = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (r.top < vh * 0.9 && r.bottom > 0) {
        triggerReveal();
      }
    };

    const revealObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerReveal();
          revealObs.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    revealObs.observe(outer);
    checkVisible();

    let smoothed = -1;
    let rafId = 0;
    let active = false;

    const tick = () => {
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (!didReveal && rect.top < vh * 0.9 && rect.bottom > 0) {
        triggerReveal();
      }
      const raw = Math.max(0, Math.min(1, (vh - rect.top) / Math.max(1, vh * 2)));
      smoothed = smoothed < 0 ? raw : smoothed + (raw - smoothed) * 0.12;
      if (img) {
        const yPct = -parallaxPct + 2 * parallaxPct * smoothed;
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
    pObs.observe(outer);
    tick();

    window.addEventListener("scroll", checkVisible, { passive: true });

    return () => {
      revealObs.disconnect();
      pObs.disconnect();
      window.removeEventListener("scroll", checkVisible);
      active = false;
      window.cancelAnimationFrame(rafId);
    };
  }, [parallaxPct]);

  return (
    <div
      ref={outerRef}
      data-curtain-reveal="true"
      data-revealed={revealed ? "true" : "false"}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        data-curtain-mask="true"
        style={{
          clipPath: revealed ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          transition: "clip-path 1.6s cubic-bezier(0.65, 0.05, 0.36, 1)",
          willChange: "clip-path",
        }}
        className="relative h-full w-full overflow-hidden"
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          style={{
            height: "116%",
            top: "-8%",
            scale: revealed ? "1" : "1.12",
            transition: "scale 2.2s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className={`absolute left-0 w-full object-cover object-center will-change-transform ${imgClassName}`}
        />
      </div>
    </div>
  );
}
