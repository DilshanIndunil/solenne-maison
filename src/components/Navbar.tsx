"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { BRAND, FORMULAS, NAV_LINKS } from "@/data/solenne";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = query.trim()
    ? FORMULAS.filter(
        (f) =>
          f.name.toLowerCase().includes(query.toLowerCase()) ||
          f.type.toLowerCase().includes(query.toLowerCase())
      )
    : FORMULAS;

  return (
    <>
      <header className="fixed top-4 right-0 left-0 z-50 px-4">
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.55)",
            backdropFilter: "blur(12px)",
            boxShadow:
              "0px 12px 20px 0px rgba(26, 20, 15, 0.08), inset 0px 1px 1px 0px rgba(255, 255, 255, 0.9)",
          }}
          className="mx-auto flex h-[56px] max-w-[780px] items-center justify-between gap-4 rounded-full border border-white/75 px-5"
        >
          <Link
            href="/"
            className="font-serif-display text-[20px] font-normal tracking-[-0.01em] text-[#1a1a1a]"
          >
            {BRAND.name}
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? "bg-[#1a1a1a] text-white"
                      : "text-[#7a7670] hover:bg-[#1a1a1a]/[0.06] hover:text-[#1a1a1a]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search formulas"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#1a1a1a] transition-colors hover:bg-[#f7f6f3]"
            >
              <Search className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <Link
              href="/contact"
              className="rounded-full bg-[#1a1a1a] px-4 py-1.5 text-[13px] font-medium text-white transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#6e6a63]"
            >
              Contact
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1a1a1a] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="mx-auto mt-2 max-w-[780px] rounded-[20px] border border-[#e8e6e1] bg-white p-5 shadow-lg md:hidden">
            <nav className="flex flex-col divide-y divide-[#e8e6e1]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-3 text-[15px] font-medium text-[#1a1a1a]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/ingredients"
                className="py-3 text-[15px] font-medium text-[#1a1a1a]"
              >
                Ingredients
              </Link>
              <Link
                href="/reviews"
                className="py-3 text-[15px] font-medium text-[#1a1a1a]"
              >
                Reviews
              </Link>
            </nav>
            <div className="mt-4">
              <Link href="/contact" className="btn-pill-dark w-full">
                Book a skin consultation
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/25 px-4 pt-24 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[520px] rounded-[20px] border border-[#e8e6e1] bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#e8e6e1] pb-3">
              <Search className="h-4 w-4 text-[#7a7670]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search our six formulas..."
                className="w-full text-[14px] text-[#1a1a1a] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-[#7a7670] hover:text-[#1a1a1a]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-3 divide-y divide-[#e8e6e1]">
              {filtered.map((f) => (
                <li key={f.slug}>
                  <Link
                    href={`/collection/${f.slug}`}
                    className="flex items-center justify-between py-3 text-[14px] hover:opacity-70"
                  >
                    <span className="font-medium text-[#1a1a1a]">{f.name}</span>
                    <span className="text-[12px] text-[#7a7670]">
                      {f.size} · {f.price}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
