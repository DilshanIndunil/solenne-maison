export const BRAND = {
  name: "Solenne",
  tagline: "Skin, in its quietest form.",
  origin: "Alpine Clinical Skincare from Geneva",
  maisonsLine: "Zurich · Paris · Tokyo",
  email: "maison@solenneskin.com",
  phone: "+41 44 580 2410",
  copyright: "© 2026 Solenne Maison · Clinical Skincare",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
] as const;

export interface Formula {
  num: string;
  slug: string;
  name: string;
  category: "Serums" | "Moisturisers" | "Cleansers" | "SPF";
  badge: string;
  type: string;
  size: string;
  price: string;
  shortDesc: string;
  clinicalNote: string;
  keyActives: { num: string; title: string; detail: string }[];
  ritual: string;
  image: string;
}

export const FORMULAS: Formula[] = [
  {
    num: "01",
    slug: "renewal-serum",
    name: "Renewal Serum",
    category: "Serums",
    badge: "SERUM",
    type: "Peptide & marine serum",
    size: "30 ml",
    price: "$68",
    shortDesc:
      "A weightless peptide and marine serum that melts into skin like water and leaves it visibly fuller, smoother and quietly luminous.",
    clinicalNote: "94% showed improved skin elasticity after 28 days (n=62).",
    keyActives: [
      {
        num: "01",
        title: "Five peptides",
        detail: "signal skin to look firmer and more resilient.",
      },
      {
        num: "02",
        title: "Two hyaluronic weights",
        detail: "hydrate the surface and the layers beneath.",
      },
      {
        num: "03",
        title: "Alpine snow algae",
        detail: "a resilient botanical that refines texture and restores glow.",
      },
    ],
    ritual: "Press three drops onto damp skin morning and evening before moisturiser.",
    image: "/images/prod-serum.jpg",
  },
  {
    num: "02",
    slug: "barrier-cream",
    name: "Barrier Cream",
    category: "Moisturisers",
    badge: "MOISTURISER",
    type: "Ceramide cream",
    size: "50 ml",
    price: "$74",
    shortDesc:
      "A cushiony, fragrance-free biomimetic ceramide emulsion that restores lipid balance and calms reactive skin without heaviness.",
    clinicalNote: "38% reduction in transepidermal water loss within 7 days.",
    keyActives: [
      { num: "01", title: "Ceramides NP, AP & EOP", detail: "mirror skin's own lipid mortar." },
      { num: "02", title: "2% Ectoin", detail: "shields stressed skin from urban dryness." },
      { num: "03", title: "Squalane", detail: "seals in weightless softness without shine." },
    ],
    ritual: "Warm a pearl-sized amount between palms and press gently over face and neck.",
    image: "/images/prod-cream.jpg",
  },
  {
    num: "03",
    slug: "gel-cleanser",
    name: "Gel Cleanser",
    category: "Cleansers",
    badge: "CLEANSER",
    type: "Low-pH gel cleanser",
    size: "200 ml",
    price: "$42",
    shortDesc:
      "A pH 5.2 amino-acid gel that lifts daily SPF and impurities while leaving the skin barrier quiet, supple and never tight.",
    clinicalNote: "Zero barrier disruption measured across 100% sensitive-skin panelists.",
    keyActives: [
      { num: "01", title: "Oat amino acids", detail: "cleanse cleanly without sulphate stripping." },
      { num: "02", title: "Panthenol B5", detail: "soothes redness as you rinse." },
      { num: "03", title: "Thermal glacial water", detail: "minerals that calm reactive skin." },
    ],
    ritual: "Massage onto damp skin for 45 seconds, then rinse with lukewarm water.",
    image: "/images/prod-cleanser.jpg",
  },
  {
    num: "04",
    slug: "mineral-fluid-spf-30",
    name: "Mineral Fluid SPF 30",
    category: "SPF",
    badge: "SPF",
    type: "Mineral sun fluid",
    size: "50 ml",
    price: "$56",
    shortDesc:
      "A sheer non-nano zinc oxide fluid that vanishes into every skin tone with a calm satin finish and zero chalky cast.",
    clinicalNote: "Broad-spectrum UVA/UVB protection tested to ISO 24444.",
    keyActives: [
      { num: "01", title: "Non-nano zinc oxide", detail: "clean mineral UVA/UVB defense." },
      { num: "02", title: "Niacinamide 2%", detail: "keeps tone even under daily light." },
      { num: "03", title: "Bisabolol", detail: "prevents midday heat sensitivity." },
    ],
    ritual: "Apply two finger-lengths as the final step of your morning routine.",
    image: "/images/prod-spf.jpg",
  },
  {
    num: "05",
    slug: "night-oil",
    name: "Night Oil",
    category: "Serums",
    badge: "OIL",
    type: "Botanical night oil",
    size: "75 ml",
    price: "$82",
    shortDesc:
      "A dry-touch cold-pressed botanical oil enriched with bakuchiol to soften fine lines and nourish skin while you sleep.",
    clinicalNote: "91% woke to visibly calmer, softer skin after 14 nights.",
    keyActives: [
      { num: "01", title: "1% Bakuchiol", detail: "gentle plant-derived renewal without retinoid irritation." },
      { num: "02", title: "Rosehip & sea buckthorn", detail: "omega-rich overnight replenishment." },
      { num: "03", title: "Tocopherol", detail: "antioxidant lipid protection." },
    ],
    ritual: "Press four drops as the final evening step over Barrier Cream.",
    image: "/images/prod-oil.jpg",
  },
  {
    num: "06",
    slug: "lip-cheek-balm",
    name: "Lip & Cheek Balm",
    category: "Moisturisers",
    badge: "BALM",
    type: "Tinted golden balm",
    size: "8 ml",
    price: "$34",
    shortDesc:
      "A restorative ceramide and shea balm that melts into lips and cheekbones for a subtle, sunlit mineral sheen.",
    clinicalNote: "12-hour measured lip hydration with zero synthetic fragrance.",
    keyActives: [
      { num: "01", title: "Tri-peptide complex", detail: "visibly smooths and plumps dry lips." },
      { num: "02", title: "Unrefined shea esters", detail: "cushioning comfort without stickiness." },
      { num: "03", title: "Mineral iron oxides", detail: "quiet, sheer warmth." },
    ],
    ritual: "Tap onto lips, cheekbones, or brow bones whenever skin asks for calm.",
    image: "/images/prod-balm.jpg",
  },
];

export interface JournalEssay {
  slug: string;
  date: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
}

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    slug: "a-slower-morning-notes-from-our-founder",
    date: "November 2026",
    readTime: "4 min read",
    category: "Founder’s Note",
    title: "A slower morning: notes from our founder",
    excerpt:
      "Why we spent four years removing thirty-two ingredients to leave only what skin genuinely recognises.",
    body: [
      "When we began formulating Solenne in Geneva, our shelves looked like everyone else’s: twelve steps, conflicting acids, and lingering synthetic fragrance disguised as luxury.",
      "Our dermatologists asked a simpler question: what happens when you build only six formulas, each centred on one clinically proven active at its exact studied concentration, and stop there?",
      "Four years later, every bottle on our marble counter earns its place. Fewer steps, calmer barriers, and more quiet certainty each morning.",
    ],
    image: "/images/hero-desktop.jpg",
  },
  {
    slug: "the-three-minute-morning-and-why-less-works",
    date: "October 2026",
    readTime: "3 min read",
    category: "Ritual",
    title: "The three-minute morning, and why less works",
    excerpt:
      "Cleanse gently, press in one targeted peptide serum, seal with mineral SPF — and let skin do the rest.",
    body: [
      "Over-exfoliation and seven-layer routines are the single most common cause of sensitivity we see in our Zurich, Paris, and Tokyo consultation rooms.",
      "Skin is an intelligent organ. Give it pH-balanced cleansing, multi-weight hydration, and reliable mineral UV protection, and its natural renewal cycle thrives.",
    ],
    image: "/images/prod-serum.jpg",
  },
  {
    slug: "ceramides-explained-without-the-jargon",
    date: "September 2026",
    readTime: "5 min read",
    category: "Clinical",
    title: "Ceramides, explained without the jargon",
    excerpt:
      "Understanding the 3:1:1 lipid ratio that actually rebuilds a compromised moisture barrier.",
    body: [
      "Think of your stratum corneum as brickwork: skin cells are the bricks, and ceramides, cholesterol, and free fatty acids form the mortar holding water inside.",
      "Barrier Cream delivers biomimetic ceramides NP, AP, and EOP alongside 2% ectoin so depleted winter skin regains quiet resilience within a single week.",
    ],
    image: "/images/prod-cream.jpg",
  },
  {
    slug: "inside-the-geneva-lab-four-years-six-formulas",
    date: "August 2026",
    readTime: "6 min read",
    category: "Laboratory",
    title: "Inside the Geneva lab where six formulas took four years",
    excerpt:
      "Stability trials, blind texture panels, and why we rejected 114 iterations of Mineral Fluid SPF 30.",
    body: [
      "Formulating without silicones, essential oils, or masking fragrance leaves nowhere to hide. Every emulsion must feel weightless purely through cold-process architecture.",
      "Each of our six formulas underwent independent 28-day instrumental testing before a single bottle was poured.",
    ],
    image: "/images/prod-cleanser.jpg",
  },
  {
    slug: "what-a-clinical-study-really-tells-you",
    date: "July 2026",
    readTime: "4 min read",
    category: "Clinical",
    title: "What a clinical study really tells you",
    excerpt:
      "How to read sample sizes, corneometer readings, and the difference between perception and measurement.",
    body: [
      "Marketing claims often blur consumer questionnaires with instrumental clinical measurement. At Solenne, we publish both transparently on every formula page.",
      "True confidence comes from repeatable data — not louder adjectives.",
    ],
    image: "/images/prod-spf.jpg",
  },
  {
    slug: "evening-skin-the-case-for-oil",
    date: "June 2026",
    readTime: "3 min read",
    category: "Ritual",
    title: "Evening skin: the case for oil",
    excerpt:
      "Why cold-pressed lipids paired with 1% bakuchiol soften overnight moisture loss without clogging pores.",
    body: [
      "Skin permeability peaks at night, making evening the ideal window for lipid replenishment and gentle cell turnover.",
      "Pressing four drops of Night Oil over Barrier Cream seals in hydration while letting skin wake supple and rested.",
    ],
    image: "/images/prod-oil.jpg",
  },
  {
    slug: "designing-a-bathroom-shelf-with-fewer-bottles",
    date: "May 2026",
    readTime: "3 min read",
    category: "Design",
    title: "Designing a bathroom shelf with fewer bottles",
    excerpt:
      "Heavy UV-protective frosted glass, refillable pumps, and calm typography that quiets visual noise.",
    body: [
      "A cluttered sink creates low-grade morning fatigue. We designed every Solenne vessel in tactile frosted glass that feels calm in the hand and quietly belongs in your space.",
    ],
    image: "/images/prod-balm.jpg",
  },
];

export const INGREDIENTS_GLOSSARY = [
  {
    name: "Five-Peptide Matrix",
    origin: "Biotech synthesis · Geneva",
    role: "Signals firmer texture and elastic bounce without irritation.",
    foundIn: "Renewal Serum",
  },
  {
    name: "Biomimetic Ceramides (NP, AP, EOP)",
    origin: "Plant-fermented lipids",
    role: "Rebuilds the skin barrier mortar to prevent moisture loss.",
    foundIn: "Barrier Cream",
  },
  {
    name: "Non-Nano Zinc Oxide",
    origin: "Purified mineral UV filter",
    role: "Broad-spectrum UVA/UVB shield with a sheer satin finish.",
    foundIn: "Mineral Fluid SPF 30",
  },
  {
    name: "1% Pure Bakuchiol",
    origin: "Cold-extracted Babchi seed",
    role: "Gentle overnight smoothing alternative to traditional retinoids.",
    foundIn: "Night Oil",
  },
  {
    name: "Oat Amino Acids & Panthenol B5",
    origin: "Nordic oat extract",
    role: "Low-pH cleansing that calms redness while lifting daily SPF.",
    foundIn: "Gel Cleanser",
  },
] as const;

export const MAISONS = [
  {
    city: "Zurich",
    address: "Bahnhofstrasse 48, 8001 Zürich",
    hours: "Mon – Sat, 10:00 – 19:00",
    phone: "+41 44 580 2410",
  },
  {
    city: "Paris",
    address: "14 Rue Vieille-du-Temple, 75004 Paris",
    hours: "Tue – Sun, 11:00 – 19:30",
    phone: "+33 1 86 95 40 12",
  },
  {
    city: "Tokyo",
    address: "5-7-21 Minami-Aoyama, Minato-ku, Tokyo",
    hours: "Daily, 11:00 – 20:00",
    phone: "+81 3 6427 8910",
  },
] as const;

export const CLINICAL_REVIEWS = [
  {
    quote:
      "Renewal Serum replaced three different bottles on my shelf. Within two weeks my skin looked noticeably calmer and more rested.",
    author: "Clara V.",
    city: "Zurich",
    product: "Renewal Serum",
  },
  {
    quote:
      "Barrier Cream is the only moisturiser that gets my reactive skin through Parisian winters with zero redness.",
    author: "Camille B.",
    city: "Paris",
    product: "Barrier Cream",
  },
  {
    quote:
      "Finally a mineral SPF 30 that leaves zero white cast and feels like a breathable silk fluid.",
    author: "Haruka S.",
    city: "Tokyo",
    product: "Mineral Fluid SPF 30",
  },
  {
    quote:
      "The complimentary consultation in Zurich simplified my routine down to three steps. My skin has never been quieter.",
    author: "Nadia K.",
    city: "Geneva",
    product: "Full Routine",
  },
] as const;
