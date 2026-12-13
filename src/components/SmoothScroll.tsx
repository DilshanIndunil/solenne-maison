"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SmoothScroll({ lerp = 0.075 }: { lerp?: number }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ("ontouchstart" in window && navigator.maxTouchPoints > 0) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let rafId = 0;
    let running = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.4) {
        current = target;
        window.scrollTo(0, current);
        running = false;
        return;
      }
      current += diff * lerp;
      window.scrollTo(0, current);
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      let node = e.target as HTMLElement | null;
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node);
        if (
          (style.overflowY === "auto" || style.overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight
        ) {
          return;
        }
        node = node.parentElement;
      }
      e.preventDefault();
      if (!running) {
        current = window.scrollY;
        target = window.scrollY;
      }
      target = Math.max(0, Math.min(maxScroll(), target + e.deltaY));
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScrollSync = () => {
      if (!running) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScrollSync, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScrollSync);
    };
  }, [pathname, lerp]);

  return null;
}
