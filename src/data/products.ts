export type ProductSlug = "ready-mix-concrete" | "concrete-solid-blocks" | "aggregates";

export type Product = {
  slug: ProductSlug;
  index: string;
  name: string;
  category: string;
  short: string;
  intro: string;
  image: string;
  facts: { value: string; label: string }[];
  advantages: string[];
};

export const products: Product[] = [
  {
    slug: "ready-mix-concrete",
    index: "01",
    name: "Ready-Mix Concrete",
    category: "RMC · I S Infra Conmix",
    short: "M5 to M70 grades, self-compacting and specialty mixes, batched at three plants.",
    intro:
      "Consistent, plant-batched concrete for developers, contractors, architects, government agencies and individual home builders. Certified by QCI and ISO, audited by Bureau Veritas, and backed by our own fleet of transit mixers and pumps.",
    image: "/images/rmc-pour.jpg",
    facts: [
      { value: "M5–M70", label: "Grade range" },
      { value: "1.5M+ m³", label: "Concrete produced" },
      { value: "7", label: "Specialty mix families" },
    ],
    advantages: [
      "Wide grade range from M5 to M70, plus SCC and SDC",
      "QCI & ISO certified, audited by Bureau Veritas",
      "Associate member of RMCMA",
      "Own transit mixers and pumps for reliable delivery",
    ],
  },
  {
    slug: "concrete-solid-blocks",
    index: "02",
    name: "Concrete Solid Blocks",
    category: "Sri Vari Bricks & Concrete Products",
    short: "IS-compliant solid blocks in 4, 6 and 8 inch sizes, up to 30,000 a day.",
    intro:
      "Dimensionally accurate solid blocks made at our manufacturing units in North and East Bangalore. Higher compressive strength, low water absorption and a clean finish for plastering.",
    image: "/images/blocks-1.jpg",
    facts: [
      { value: "30,000", label: "Blocks per day" },
      { value: "IS", label: "Standards compliant" },
      { value: "4″ 6″ 8″", label: "Standard sizes" },
    ],
    advantages: [
      "Complies with IS standards",
      "Higher compression strength and lower water absorption",
      "High dimensional accuracy for a smoother plastering finish",
      "Faster laying and better labour productivity",
      "Environment friendly",
    ],
  },
  {
    slug: "aggregates",
    index: "03",
    name: "Coarse & Fine Aggregates",
    category: "Aggregates · M-Sand · P-Sand",
    short: "Crushed stone, M-Sand and P-Sand to IS 383:2016, from 3-stage crushing.",
    intro:
      "Great foundations start with good raw material. Our aggregates are crushed from quality parent rock and graded to IS 383:2016, giving strong bonding and consistent gradation.",
    image: "/images/crusher-aerial.jpg",
    facts: [
      { value: "IS 383", label: "2016 graded aggregates" },
      { value: "3-stage", label: "Crushing process" },
      { value: "11", label: "Products supplied" },
    ],
    advantages: [
      "Produced from good quarry sources",
      "Consistent gradation to quality standards",
      "Cubical particle shape and surface texture",
      "High compressive strength in concrete",
      "Lower moisture absorption and voids, better workability",
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/* ---------- Ready-mix concrete families ---------- */

export type ConcreteType = {
  id: string;
  name: string;
  spec: string;
  description: string;
  uses: string[];
  /** Plain-language application shown in the mix finder */
  application: string;
};

export const concreteTypes: ConcreteType[] = [
  {
    id: "normal",
    name: "Normal Conmix",
    spec: "Up to 50 MPa",
    description: "High-performance concrete for everyday structural work.",
    uses: ["Flat slabs", "Post-tension slabs", "Foundations", "Precast works", "Conventional civil projects"],
    application: "Slabs & foundations",
  },
  {
    id: "high-strength",
    name: "High Strength Conmix",
    spec: "50 to 100+ MPa",
    description: "High-grade concrete for heavily loaded, demanding structures.",
    uses: ["Bridges", "Metro rail", "High-rise structures"],
    application: "High-rise, bridges & metro",
  },
  {
    id: "high-flow",
    name: "High-Flow Conmix",
    spec: "Self-compacting",
    description:
      "Self-compacting, self-levelling and free-flowing. No vibration needed, easy placement and fewer pour points.",
    uses: ["Columns", "Walls & shear walls", "Beams & slabs", "Deep foundations & rafts"],
    application: "Columns, walls & dense reinforcement",
  },
  {
    id: "aquaproof",
    name: "AquaProof Conmix",
    spec: "Waterproof",
    description: "Resists water seepage and minimises plastic shrinkage cracks for durable structures.",
    uses: ["Water tanks", "Foundations", "Retaining walls", "Swimming pools", "Treatment plants"],
    application: "Water tanks, basements & pools",
  },
  {
    id: "featherlite",
    name: "Featherlite Conmix",
    spec: "800 – 1800 kg/m³",
    description: "Lightweight concrete with better thermal insulation and lower dead load on structures.",
    uses: ["Terrace slope", "Lightweight floors", "Roof screed", "Backfilling"],
    application: "Roof screed & terrace slopes",
  },
  {
    id: "fiber",
    name: "Fiber Reinforced Conmix",
    spec: "Steel fibre",
    description: "Steel-fibre concrete with higher ductility and load-bearing capacity for safer, economical floors.",
    uses: ["Industrial floors", "Commercial floors", "Basement floors", "Heavy-load pavements"],
    application: "Industrial & heavy-load floors",
  },
  {
    id: "color",
    name: "Color Reinforced Conmix",
    spec: "Coloured finish",
    description: "A broad palette of colour tones for great finishes with minimal maintenance.",
    uses: ["Warehouse flooring", "Industrial flooring", "Beautification"],
    application: "Decorative & coloured floors",
  },
];

/* ---------- Solid blocks ---------- */

export const blockSpecs = [
  { size: "400 × 200 × 200", inch: "8″", strength: "6.25", absorption: "4.51", density: "2086" },
  { size: "400 × 150 × 200", inch: "6″", strength: "7.65", absorption: "4.85", density: "2133" },
  { size: "400 × 100 × 200", inch: "4″", strength: "4.87", absorption: "5.57", density: "2077" },
];

/* ---------- Aggregates ---------- */

export type AggregateItem = {
  /** Size / grade name shown on the chip and as the photo label. */
  label: string;
  /** Photo in /public/images/aggregates. */
  image: string;
  alt: string;
  /** Featured in the 1x4 strip beside the chips (in this order). */
  featured?: boolean;
};

export const aggregateGallery: AggregateItem[] = [
  { label: "6 mm", image: "/images/aggregates/6mm.jpg", alt: "6 mm crushed stone aggregate", featured: true },
  { label: "12 mm", image: "/images/aggregates/12mm.jpg", alt: "12 mm crushed stone aggregate", featured: true },
  { label: "20 mm", image: "/images/aggregates/20mm.jpg", alt: "20 mm crushed stone aggregate", featured: true },
  { label: "40 mm", image: "/images/aggregates/40mm.jpg", alt: "40 mm crushed stone aggregate" },
  { label: "M-Sand", image: "/images/aggregates/m-sand.jpg", alt: "M-Sand manufactured fine aggregate", featured: true },
  { label: "Double-washed M-Sand", image: "/images/aggregates/double-washed-m-sand.jpg", alt: "Double-washed M-Sand" },
  { label: "P-Sand", image: "/images/aggregates/p-sand.jpg", alt: "P-Sand plastering sand" },
  { label: "GSB", image: "/images/aggregates/gsb.jpg", alt: "Granular Sub-Base (GSB)" },
  { label: "WMM", image: "/images/aggregates/wmm.jpg", alt: "Wet Mix Macadam (WMM)" },
  { label: "Solid block mix material", image: "/images/aggregates/solid-block-mix.jpg", alt: "Mixing material for solid blocks" },
  { label: "Soling stone", image: "/images/aggregates/soling-stone.jpg", alt: "Soling stone" },
];

export const crushingStages = [
  { name: "Jaw crusher", note: "Primary crushing of parent rock" },
  { name: "Cone crusher", note: "Secondary reduction and shaping" },
  { name: "VSI", note: "Vertical shaft impactor for cubical particles" },
];
