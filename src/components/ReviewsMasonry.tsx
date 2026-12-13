"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { CLINICAL_REVIEWS } from "@/data/solenne";

interface PhotoTile {
  kind: "photo";
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: string;
}

interface QuoteTile {
  kind: "quote";
  id: string;
  quote: string;
  author: string;
  product: string;
}

type MasonryTile = PhotoTile | QuoteTile;

const COLUMNS: MasonryTile[][] = [
  [
    {
      kind: "photo",
      id: "rev-photo-1",
      src: "/images/hero-mobile.jpg",
      alt: "Luminous hydrated skin after four weeks of Renewal Serum",
      caption: "Clara V. · Renewal Serum",
      aspect: "aspect-[3/4]",
    },
    {
      kind: "quote",
      id: "rev-quote-1",
      quote: CLINICAL_REVIEWS[0].quote,
      author: CLINICAL_REVIEWS[0].author,
      product: CLINICAL_REVIEWS[0].product,
    },
  ],
  [
    {
      kind: "quote",
      id: "rev-quote-2",
      quote: CLINICAL_REVIEWS[1].quote,
      author: CLINICAL_REVIEWS[1].author,
      product: CLINICAL_REVIEWS[1].product,
    },
    {
      kind: "photo",
      id: "rev-photo-2",
      src: "/images/prod-cream.jpg",
      alt: "Barrier Cream texture on travertine stone",
      caption: "Camille B. · Barrier Cream",
      aspect: "aspect-[4/4]",
    },
  ],
  [
    {
      kind: "photo",
      id: "rev-photo-3",
      src: "/images/prod-balm.jpg",
      alt: "Lip & Cheek Balm mineral texture study",
      caption: "Haruka S. · Mineral Fluid SPF 30",
      aspect: "aspect-[4/5]",
    },
    {
      kind: "quote",
      id: "rev-quote-3",
      quote: CLINICAL_REVIEWS[2].quote,
      author: CLINICAL_REVIEWS[2].author,
      product: CLINICAL_REVIEWS[2].product,
    },
  ],
  [
    {
      kind: "quote",
      id: "rev-quote-4",
      quote: CLINICAL_REVIEWS[3].quote,
      author: CLINICAL_REVIEWS[3].author,
      product: CLINICAL_REVIEWS[3].product,
    },
    {
      kind: "photo",
      id: "rev-photo-4",
      src: "/images/prod-oil.jpg",
      alt: "Night Oil amber vessel in quiet light",
      caption: "Nadia K. · Full Routine",
      aspect: "aspect-[3/4]",
    },
  ],
];

/**
 * Verbatim Ondine Reviews — Masonry + Lightbox (RIKD2j...mjs):
 * - 4-column staggered 8-tile Masonry (perspective 1400px, staggered 80ms tile reveal, y: 32px -> 0, 1.15s)
 * - Clickable Photo Lightbox (backdrop rgba(247, 246, 243, 0.94), maxWidth 800px, spring pop)
 * - "Read all reviews" underlined link underneath
 */
export function ReviewsMasonry() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [lightbox, setLightbox] = useState<PhotoTile | null>(null);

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

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  let tileCounter = 0;

  return (
    <div data-reviews-masonry="true">
      <div
        ref={gridRef}
        style={{ perspective: "1400px" }}
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {COLUMNS.map((col, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-6">
            {col.map((tile) => {
              const order = tileCounter++;
              const delayMs = order * 80;
              const style: React.CSSProperties = {
                opacity: inView ? 1 : 0.001,
                transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 32px, 0)",
                transition: `opacity 1.15s cubic-bezier(0.65, 0, 0.35, 1) ${delayMs}ms, transform 1.15s cubic-bezier(0.65, 0, 0.35, 1) ${delayMs}ms`,
                willChange: "opacity, transform",
              };

              if (tile.kind === "photo") {
                return (
                  <button
                    key={tile.id}
                    type="button"
                    data-lightbox-trigger={tile.id}
                    onClick={() => setLightbox(tile)}
                    style={style}
                    aria-label={`Inspect review photo: ${tile.caption}`}
                    className={`group relative block w-full cursor-zoom-in overflow-hidden bg-[#efede9] text-left ${tile.aspect}`}
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                );
              }

              return (
                <article
                  key={tile.id}
                  style={style}
                  className="flex flex-col justify-between border border-[#e8e6e1] bg-white p-8"
                >
                  <p className="font-serif-display text-[22px] font-light leading-[1.35] text-[#1a1a1a] sm:text-[24px]">
                    “{tile.quote}”
                  </p>
                  <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.12em] text-[#7a7670]">
                    {tile.author} <span className="mx-1">·</span> {tile.product}
                  </p>
                </article>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/reviews"
          className="inline-block border-b border-[#1a1a1a] pb-0.5 text-[13px] font-medium text-[#1a1a1a] transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#7a7670] hover:text-[#7a7670]"
        >
          Read all reviews
        </Link>
      </div>

      {/* Verbatim Ondine Lightbox Modal (rgba(247, 246, 243, 0.94), maxWidth 800px, p-5) */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          data-reviews-lightbox="true"
          onClick={() => setLightbox(null)}
          style={{
            backgroundColor: "rgba(247, 246, 243, 0.94)",
            backdropFilter: "blur(8px)",
            animation: "solenne-lightbox-bg 350ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close photo preview"
            className="fixed top-6 right-6 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#e8e6e1] bg-white text-[#1a1a1a] shadow-sm transition-colors duration-300 hover:bg-[#1a1a1a] hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: "solenne-lightbox-pop 480ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="flex max-w-[800px] flex-col items-center"
          >
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[82vh] w-auto max-w-full rounded-[2px] object-contain shadow-[0_24px_60px_rgba(26,20,15,0.14)]"
            />
            <figcaption className="mt-4 text-center text-[12px] uppercase tracking-[0.14em] text-[#7a7670]">
              {lightbox.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
