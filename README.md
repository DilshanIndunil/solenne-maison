# Solenne

An ultra-minimalist clinical skincare maison website built for **Solenne** (Zurich · Paris · Tokyo). Crafted with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4** in a **Pure White (`#ffffff`), Warm Alabaster (`#f7f6f3`) & Obsidian Ink (`#1a1a1a`)** aesthetic.

---

## About Solenne

**Solenne** (*"Skin, in its quietest form."*) formulates six fragrance-free clinical essentials in Geneva — each built around one proven active with 100% published clinical measurements and complimentary consultations across Zurich, Paris, and Tokyo.

- **Maisons:** Zurich (Bahnhofstrasse 48) · Paris (14 Rue Vieille-du-Temple) · Tokyo (5-7-21 Minami-Aoyama)
- **Email:** `maison@solenneskin.com`
- **Phone:** `+41 44 580 2410`

---

## Screenshots

### Desktop — Editorial Serif Hero
![Solenne Maison Desktop Hero](docs/screenshots/desktop-hero.png)

### Desktop — Six Formulas Collection
![Solenne Maison Collection](docs/screenshots/desktop-collection.png)

### Mobile — Portrait Hero (`390×844`)
<p align="center">
  <img src="docs/screenshots/mobile-hero.png" alt="Solenne Maison Mobile View" width="340" />
</p>

---

## Key Highlights

- **Complete 21-Route Multi-Page Architecture:** Home, Collection (`/collection` + all 6 formula detail pages `/collection/[slug]`), Journal (`/journal` + all 7 editorial essay pages `/journal/[slug]`), About (`/about`), Clinical Ingredients Glossary (`/ingredients`), Client Reviews (`/reviews`), Complimentary Skin Consultations (`/contact`), `/privacy`, `/terms`, and custom editorial `404`.
- **Signature Floating Pill Navigation & Live Search:** Centered frosted white pill navbar with instant formula search modal (`Escape` to close), filterable `Quiet bestsellers` grid (`All / Serums / Moisturisers / Cleansers / SPF`), and clean hairline formula table.
- **Zero-CLS Typography & Optimized Media:** Self-hosted **Newsreader** (roman + italic) & **Hanken Grotesk** via `next/font/google`, single-download `<picture>` desktop/mobile hero, and Retina-optimized JPEGs.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + Custom CSS Design Tokens
- **Icons:** Lucide React
- **Fonts:** Newsreader & Hanken Grotesk (`next/font/google`)
- **Package Manager:** Bun

---

## Running Locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. For production:

```bash
bun run build
bun run start
```
