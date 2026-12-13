"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { FORMULAS } from "@/data/solenne";

/**
 * Verbatim Ondine h9YoNaYrg.CTNFiTaJ.mjs Hover Reveal + Index Row:
 * - 180×225px portal floating card tracking cursor (clientX + 24, clientY + 24)
 * - Spring physics { stiffness: 110, damping: 20, mass: 0.7 }, instant jump on first enter
 * - Enter: opacity 0->1, scale 0.85->1, rotate 0->3deg (350ms cubic-bezier(0.16, 1, 0.3, 1))
 * - Exit: opacity 1->0, scale 1->0.3 (500ms cubic-bezier(0.4, 0, 0.2, 1))
 * - Row padding glides smoothly 26px 0px -> 26px 24px (500ms cubic-bezier(0.33, 1, 0.68, 1))
 */
export function FormulaIndexTable() {
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [lastIdx, setLastIdx] = useState(0);
  const tableRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  const springRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    raf: 0,
    lastT: 0,
  });

  useEffect(() => {
    setMounted(true);
    const spring = springRef.current;
    const el = tableRef.current;
    let obs: IntersectionObserver | null = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
    } else if (el) {
      obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            obs?.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
    }
    const onScrollDismiss = () => setActiveIdx(null);
    window.addEventListener("scroll", onScrollDismiss, { passive: true });
    return () => {
      obs?.disconnect();
      window.removeEventListener("scroll", onScrollDismiss);
      if (spring.raf) cancelAnimationFrame(spring.raf);
    };
  }, []);

  const updateCursorTarget = (clientX: number, clientY: number, jump: boolean) => {
    const W = 180;
    const H = 225;
    const R = 24;
    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    const targetX = clientX + R + W > vw ? clientX - R - W : clientX + R;
    const targetY = Math.max(8, Math.min(clientY + R, vh - H - 8));

    const s = springRef.current;
    s.tx = targetX;
    s.ty = targetY;

    if (jump) {
      s.x = targetX;
      s.y = targetY;
      s.vx = 0;
      s.vy = 0;
      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
      }
      return;
    }

    if (!s.raf) {
      s.lastT = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.032, Math.max(0.004, (now - s.lastT) / 1000));
        s.lastT = now;
        const stiffness = 110;
        const damping = 20;
        const mass = 0.7;

        const fx = -stiffness * (s.x - s.tx) - damping * s.vx;
        const fy = -stiffness * (s.y - s.ty) - damping * s.vy;
        s.vx += (fx / mass) * dt;
        s.vy += (fy / mass) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (floatRef.current) {
          floatRef.current.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
        }

        const settled =
          Math.abs(s.x - s.tx) < 0.2 &&
          Math.abs(s.y - s.ty) < 0.2 &&
          Math.abs(s.vx) < 0.2 &&
          Math.abs(s.vy) < 0.2;

        if (settled) {
          s.x = s.tx;
          s.y = s.ty;
          s.vx = 0;
          s.vy = 0;
          if (floatRef.current) {
            floatRef.current.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
          }
          s.raf = 0;
        } else {
          s.raf = requestAnimationFrame(tick);
        }
      };
      s.raf = requestAnimationFrame(tick);
    }
  };

  const handleRowPointer = (idx: number, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }
    const isEntering = activeIdx === null;
    updateCursorTarget(e.clientX, e.clientY, isEntering);
    setLastIdx(idx);
    if (activeIdx !== idx) setActiveIdx(idx);
  };

  const previewFormula = FORMULAS[activeIdx ?? lastIdx] ?? FORMULAS[0];
  const visible = activeIdx !== null;

  return (
    <div className="relative mt-10">
      {/* Portal Cursor-Tracking Floating 180×225 Image (exact Ondine Hover Reveal) */}
      {mounted &&
        createPortal(
          <div
            ref={floatRef}
            aria-hidden="true"
            data-hover-reveal="true"
            data-visible={visible ? "true" : "false"}
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              width: "180px",
              height: "225px",
              zIndex: 45,
              pointerEvents: "none",
              willChange: "transform",
            }}
            className="hidden lg:block"
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "0% 0%",
                boxShadow: "0 24px 48px rgba(0, 0, 0, 0.08)",
                overflow: "hidden",
                backgroundColor: "#ffffff",
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "scale(1) rotate(3deg)"
                  : "scale(0.35) rotate(0deg)",
                transition: visible
                  ? "opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)"
                  : "opacity 0.55s cubic-bezier(0.55, 0, 1, 0.45), transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <img
                src={previewFormula.image}
                alt=""
                className="block h-full w-full object-cover object-center"
              />
            </div>
          </div>,
          document.body
        )}

      {/* Column Headers */}
      <div className="flex items-center border-b border-[#e8e6e1] py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7a7670]">
        <span className="w-[56px] shrink-0 sm:w-[80px]">No.</span>
        <span className="flex-1">Formula</span>
        <span className="hidden w-[280px] shrink-0 md:block">Type</span>
        <span className="hidden w-[160px] shrink-0 sm:block lg:w-[200px]">Size</span>
        <span className="w-[64px] shrink-0 text-right">Price</span>
      </div>

      {/* Exact Ondine Index Rows (padding 26px 0 -> hover 26px 24px, 500ms cubic-bezier(0.33, 1, 0.68, 1)) */}
      <div
        ref={tableRef}
        className="divide-y divide-[#e8e6e1] border-b border-[#e8e6e1]"
        onMouseLeave={() => setActiveIdx(null)}
      >
        {FORMULAS.map((f, idx) => (
          <div
            key={f.slug}
            style={{
              opacity: inView ? 1 : 0.001,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 24px, 0)",
              transition: `opacity 1.15s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 100}ms, transform 1.15s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 100}ms`,
            }}
          >
            <Link
              href={`/collection/${f.slug}`}
              data-formula-row={f.slug}
              onMouseEnter={(e) => handleRowPointer(idx, e)}
              onMouseMove={(e) => handleRowPointer(idx, e)}
              className="solenne-index-row flex w-full items-center text-[15px]"
            >
              <span className="font-serif-display w-[56px] shrink-0 text-[14px] font-light text-[#7a7670] sm:w-[80px]">
                {f.num}
              </span>
              <span className="font-serif-display flex-1 pr-4 text-[21px] font-light text-[#1a1a1a] sm:text-[24px]">
                {f.name}
              </span>
              <span className="hidden w-[280px] shrink-0 pr-4 text-[14px] text-[#7a7670] md:block">
                {f.type}
              </span>
              <span className="hidden w-[160px] shrink-0 pr-4 text-[14px] text-[#7a7670] sm:block lg:w-[200px]">
                {f.size}
              </span>
              <span className="w-[64px] shrink-0 text-right text-[14px] font-normal text-[#1a1a1a]">
                {f.price}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
