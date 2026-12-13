"use client";

import React, { useEffect, useRef } from "react";

const TEXT =
  "We make fewer things, with more care. Six formulas, each built around one proven active and nothing your skin doesn’t need — so the only thing left is the result.";
const WORDS = TEXT.split(" ");

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function lerpRgb(t: number) {
  // #B5B1AA (181, 177, 170) -> #1A1A1A (26, 26, 26)
  const r = Math.round(181 + (26 - 181) * t);
  const g = Math.round(177 + (26 - 177) * t);
  const b = Math.round(170 + (26 - 170) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Verbatim Ondine Manifesto — Text Reveal (frame-02 & frame-03):
 * Full-width Newsreader paragraph scrubbing word-by-word from #B5B1AA -> #1A1A1A
 * over scroll window [start: 0.85vh, end: 0.35vh].
 */
export function ScrollManifesto() {
  const ref = useRef<HTMLHeadingElement>(null);
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      spanRefs.current.forEach((s) => {
        if (s) s.style.color = "rgb(26, 26, 26)";
      });
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.85;
      const endY = vh * 0.35;
      const span = Math.max(1, startY - endY + rect.height);
      const progress = clamp((startY - rect.top) / span, 0, 1);

      const n = WORDS.length;
      for (let i = 0; i < n; i++) {
        const node = spanRefs.current[i];
        if (!node) continue;
        const w0 = i / n;
        const w1 = Math.min(1, w0 + 1 / n);
        const local = clamp((progress - w0) / Math.max(0.0001, w1 - w0), 0, 1);
        node.style.color = lerpRgb(local);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <h2
      ref={ref}
      data-scroll-manifesto="true"
      className="font-serif-display max-w-[960px] text-[clamp(2.15rem,4.3vw,3.65rem)] font-extralight leading-[1.18] tracking-[-0.02em]"
    >
      {WORDS.map((word, idx) => (
        <span
          key={idx}
          ref={(el) => {
            spanRefs.current[idx] = el;
          }}
          className="inline-block"
          style={{
            color: "rgb(181, 177, 170)",
            marginRight: idx < WORDS.length - 1 ? "0.26em" : "0",
          }}
        >
          {word}
        </span>
      ))}
    </h2>
  );
}
