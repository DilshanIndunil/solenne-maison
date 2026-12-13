"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BRAND } from "@/data/solenne";
import { VelocityWordmark } from "./VelocityWordmark";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t border-[#e8e6e1] bg-white text-[#1a1a1a]">
      <div className="container-maison pt-20 pb-10 sm:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Newsletter ("Letters from the lab." — exact match to Ondine frame-17 + Text Submit hover) */}
          <div className="lg:col-span-5">
            <h2 className="font-serif-display text-[clamp(2rem,3.4vw,2.75rem)] font-extralight leading-tight text-[#1a1a1a]">
              Letters from the lab.
            </h2>
            <p className="mt-2.5 text-[13px] text-[#7a7670]">
              Occasional, considered, never more than twice a month.
            </p>

            {subscribed ? (
              <div className="mt-7 inline-flex items-center gap-2 text-[13px] font-medium text-[#1a1a1a]">
                <span>Thank you</span>
                <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="mt-7 flex max-w-[360px] items-center justify-between gap-3 border-b border-[#1a1a1a] pb-2.5"
              >
                <label htmlFor="lab-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="lab-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-[14px] text-[#1a1a1a] placeholder:text-[#7a7670] focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#1a1a1a] transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#7a7670]"
                >
                  <span>Subscribe</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </form>
            )}
          </div>

          {/* 3 Link Columns (SOLENNE / CARE / LEGAL — exact 400ms [0.22, 1, 0.36, 1] color hover) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#7a7670]">
                SOLENNE
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#1a1a1a]">
                <li>
                  <Link href="/collection" className="solenne-link">
                    Collection
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="solenne-link">
                    Our philosophy
                  </Link>
                </li>
                <li>
                  <Link href="/ingredients" className="solenne-link">
                    Ingredient index
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="solenne-link">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="solenne-link">
                    Journal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#7a7670]">
                CARE
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#1a1a1a]">
                <li>
                  <Link href="/about" className="solenne-link">
                    Maisons
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="solenne-link">
                    Consultations
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="solenne-link">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#7a7670]">
                LEGAL
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-[#1a1a1a]">
                <li>
                  <Link href="/privacy" className="solenne-link">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="solenne-link">
                    Terms of service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Verbatim Ondine Velocity Wordmark (scroll drift + velocity skew lean) */}
        <VelocityWordmark text={BRAND.name} />

        <div className="mt-10 flex flex-col items-center justify-between gap-3 pt-4 text-[12px] text-[#7a7670] sm:flex-row">
          <p>© 2026 Solenne Laboratoires</p>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="solenne-link-muted"
            >
              Instagram
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="solenne-link-muted"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
