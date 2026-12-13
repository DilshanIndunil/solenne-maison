"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FORMULAS } from "@/data/solenne";

const CATEGORIES = ["All", "Serums", "Moisturisers", "Cleansers", "SPF"] as const;

export function CollectionGrid({
  showHeader = false,
  fourCol = false,
}: {
  showHeader?: boolean;
  fourCol?: boolean;
}) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const items =
    active === "All"
      ? FORMULAS
      : FORMULAS.filter((f) => f.category === active);

  const visibleItems = fourCol && active === "All" ? items.slice(0, 4) : items;

  return (
    <div data-collection-grid="true">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        {showHeader ? (
          <h2 className="font-serif-display text-[clamp(2.5rem,5vw,4.3rem)] font-extralight leading-[1.02] tracking-[-0.02em] text-[#1a1a1a]">
            Quiet <span className="italic text-[#b5b1aa]">bestsellers.</span>
          </h2>
        ) : (
          <div />
        )}

        {/* Verbatim Ondine Filter Tabs (Q8GrCPQxY: 250ms active, 400ms hover, underline-offset 5px) */}
        <div
          className="flex flex-wrap items-center gap-6"
          role="tablist"
          aria-label="Filter collection"
        >
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-filter-tab={cat}
                onClick={() => setActive(cat)}
                className={`cursor-pointer py-1 text-[14px] transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "text-[#1a1a1a] underline decoration-[#1a1a1a] decoration-1 underline-offset-[5px]"
                    : "text-[#7a7670] hover:text-[#1a1a1a]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={gridRef}
        className={`mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
          fourCol ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {visibleItems.map((item, idx) => (
          <Link
            key={`${active}-${item.slug}`}
            href={`/collection/${item.slug}`}
            style={{
              opacity: inView ? 1 : 0.001,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 32px, 0)",
              transition: `opacity 1.15s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 100}ms, transform 1.15s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 100}ms`,
            }}
            className="solenne-card group flex flex-col"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f7f6f3]">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover object-center"
              />
              {/* Verbatim Ondine Product Card frosted Discover + pill (cKPX5KvO2: 450ms [0.22, 1, 0.36, 1]) */}
              <span className="solenne-discover-pill pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/90 px-3.5 py-1.5 text-[13px] font-medium text-[#1a1a1a]">
                <span>Discover</span>
                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </div>
            <div className="pt-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif-display text-[24px] font-extralight leading-tight tracking-[-0.01em] text-[#1a1a1a]">
                  {item.name}
                </h3>
                <span className="text-[14px] font-medium text-[#1a1a1a]">
                  {item.price}
                </span>
              </div>
              <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
                NO. {item.num} — {item.badge}
              </p>
              <p className="mt-1 text-[13px] text-[#7a7670]">
                {item.type} · {item.size}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
