"use client";

import React, { useEffect, useRef, useState } from "react";

export function HeroCharReveal() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(true);
      return;
    }
    const id = requestAnimationFrame(() => setActive(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Verbatim Ondine RIKD2j: Line 1 startDelay 300ms, Line 2 startDelay 600ms, 50ms per char,
  // blur(12px) y: 42px -> 0, 1.3s cubic-bezier(0.22, 1, 0.36, 1)
  const renderLine = (text: string, baseDelayMs: number) => {
    let charIndex = 0;
    return text.split(" ").map((word, wi, arr) => (
      <span
        key={wi}
        className="inline-block whitespace-nowrap"
        style={{ marginRight: wi < arr.length - 1 ? "0.24em" : "0" }}
      >
        {Array.from(word).map((ch, ci) => {
          const delay = baseDelayMs + charIndex * 48;
          charIndex += 1;
          return (
            <span
              key={ci}
              className={`solenne-char-blur ${active ? "is-visible" : ""}`}
              style={{ transitionDelay: active ? `${delay}ms` : "0ms" }}
            >
              {ch}
            </span>
          );
        })}
      </span>
    ));
  };

  return (
    <h1
      aria-label="Skin, in its quietest form."
      className="font-serif-display text-[clamp(3.1rem,8.4vw,7.4rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#1a1a1a]"
    >
      <span className="block" aria-hidden="true">
        {renderLine("Skin, in its", 300)}
      </span>
      <span
        className="block pl-[0.65em] italic sm:pl-[1.35em]"
        aria-hidden="true"
      >
        {renderLine("quietest form.", 600)}
      </span>
    </h1>
  );
}

export function EditorialReveal({
  children,
  className = "",
  delayMs = 0,
  y = 24,
  durationMs = 1150,
  ease = "cubic-bezier(0.65, 0, 0.35, 1)",
  trigger = "inView",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  y?: number;
  durationMs?: number;
  ease?: string;
  trigger?: "inView" | "mount";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    if (trigger === "mount") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [trigger]);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0.001,
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
        transition: `opacity ${durationMs}ms ${ease} ${visible ? delayMs : 0}ms, transform ${durationMs}ms ${ease} ${visible ? delayMs : 0}ms`,
        willChange: "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
