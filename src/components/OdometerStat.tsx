"use client";

import React, { useEffect, useRef, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

interface OdometerStatProps {
  target: number;
  prefix?: string;
  suffix?: string;
  padZero?: boolean;
  label: string;
  variant?: "compact" | "hero";
}

/**
 * Verbatim Ondine Odometer.CbRvtU_d.mjs:
 * - True vertical 0–9 digit drums sliding to -digit * 1em
 * - duration: 1.6s, stagger: 0.12s per digit, ease: cubic-bezier(0.16, 1, 0.3, 1)
 * - Hero variant: 220px clamp Newsreader weight 200 (-0.06em), top-aligned italic #B5B1AA suffix
 */
export function OdometerStat({
  target,
  prefix = "",
  suffix = "",
  padZero = false,
  label,
  variant = "compact",
}: OdometerStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setRun(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const rawText = padZero && target < 10 ? `0${target}` : String(target);
  const chars = rawText.split("");
  const isHero = variant === "hero";

  return (
    <div ref={ref} data-odometer-stat="true" data-odometer-run={run ? "true" : "false"}>
      <div
        aria-label={`${prefix}${rawText}${suffix}`}
        className={`flex w-max whitespace-nowrap ${
          isHero ? "items-start gap-1" : "items-baseline gap-0.5"
        }`}
      >
        {prefix && (
          <span
            aria-hidden="true"
            className={`font-serif-display leading-none text-[#1a1a1a] ${
              isHero
                ? "text-[clamp(4.8rem,11vw,13.75rem)] font-extralight tracking-[-0.06em]"
                : "text-[clamp(1.8rem,3vw,2.6rem)]"
            }`}
          >
            {prefix}
          </span>
        )}

        <span
          aria-hidden="true"
          className={`font-serif-display inline-flex leading-none tabular-nums text-[#1a1a1a] ${
            isHero
              ? "text-[clamp(4.8rem,11vw,13.75rem)] font-extralight tracking-[-0.06em]"
              : "text-[clamp(1.8rem,3vw,2.6rem)]"
          }`}
        >
          {chars.map((ch, idx) =>
            /[0-9]/.test(ch) && !reduced ? (
              <span
                key={idx}
                style={{
                  display: "inline-block",
                  height: "1em",
                  overflow: "hidden",
                  lineHeight: 1,
                  verticalAlign: "top",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    transform: run ? `translateY(${-Number(ch)}em)` : "translateY(0em)",
                    transition: `transform 1.6s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.12}s`,
                    willChange: "transform",
                  }}
                >
                  {DIGITS.map((d) => (
                    <span key={d} style={{ height: "1em", lineHeight: 1 }}>
                      {d}
                    </span>
                  ))}
                </span>
              </span>
            ) : (
              <span key={idx} style={{ lineHeight: 1 }}>
                {ch}
              </span>
            )
          )}
        </span>

        {suffix && (
          <span
            aria-hidden="true"
            className={`font-serif-display leading-none ${
              isHero
                ? "mt-[0.12em] text-[clamp(2rem,4.5vw,5rem)] font-extralight italic text-[#b5b1aa]"
                : "text-[clamp(1.2rem,2vw,1.8rem)] italic text-[#b5b1aa]"
            }`}
          >
            {suffix}
          </span>
        )}
      </div>

      <p className={isHero ? "mt-6 text-[15px] text-[#7a7670]" : "mt-1 text-[12px] text-[#7a7670]"}>
        {label}
      </p>
    </div>
  );
}
