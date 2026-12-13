import type { Metadata } from "next";
import React from "react";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/solenne";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solenne-maison.vercel.app"),
  title: {
    default: `${BRAND.name} — ${BRAND.origin}`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "Clinical actives, poured into textures that feel like nothing at all. Six fragrance-free formulas with 100% published clinicals. Maisons in Zurich, Paris & Tokyo.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Six fragrance-free clinical skincare formulas crafted in Geneva. Fewer steps, more certainty.",
    images: [{ url: "/images/hero-desktop.jpg", width: 1600, height: 900 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${hanken.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll lerp={0.075} />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
