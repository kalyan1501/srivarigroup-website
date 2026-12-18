/**
 * Single source of truth for company facts. Everything here comes from the
 * current srivarigroup.net unless marked TODO(client).
 *
 * TODO(client): the old site contradicts itself on several numbers (projects,
 * customers, plant counts). Only consistent figures are shown prominently.
 */
export const site = {
  name: "Sri Vari Group",
  tagline: "Strengthening foundations with premium quality.",
  description:
    "Sri Vari Group supplies ready-mix concrete (M5–M70), concrete solid blocks and graded aggregates across Bengaluru. ISO 9001:2015 and QCI certified, IS-compliant quality, since 2002.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://srivarigroup.net",
  founded: 2002,
  email: { info: "info@srivarigroup.net", sales: "sales@srivarigroup.net" },
  phones: [
    { name: "Kesavamurthy K", role: "CEO", display: "+91 94804 16955", tel: "+919480416955" },
    { name: "Nataraj S", role: "General Manager", display: "+91 98808 19841", tel: "+919880819841" },
  ],
  // TODO(client): confirm this number is active on WhatsApp.
  whatsapp: "919480416955",
  address: {
    short: "Hoskote, Bengaluru, Karnataka 562114",
    lines: ["Sy. No. 37/1 & Sy. No. 71/2", "Near Sri Kateramma Temple", "Allapanahalli & Kallahalli Village", "Hoskote, Bengaluru, Karnataka 562114"],
    full: "Sy. No. 37/1 & Sy. No. 71/2, Near Sri Kateramma Temple, Allapanahalli Village & Kallahalli Village, Hoskote, Bengaluru, Karnataka 562114",
    mapEmbed: "https://www.google.com/maps?q=Sri+Kateramma+Temple+Allapanahalli+Hoskote+Bengaluru&output=embed",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Sri+Kateramma+Temple+Allapanahalli+Hoskote+Bengaluru",
  },
  leadership: [
    { name: "Ramesh Bommineni", role: "Chairman" },
    { name: "Shankar N K", role: "Managing Director" },
    { name: "Kesavamurthy K", role: "CEO" },
    { name: "Nataraj S", role: "General Manager" },
  ],
  facilities: [
    { kind: "RMC", name: "RMC Unit 1", place: "Kannuru, Off Hennuru–Bagalur Road, Bangalore" },
    { kind: "RMC", name: "RMC Unit 2", place: "Ettakodi, Off Hope Farm–Chikkatirupathi Road, Bangalore" },
    { kind: "RMC", name: "RMC Unit 3", place: "Hosakote, Off Hosakote–Sulibele Road, Bangalore" },
    { kind: "Blocks", name: "Solid Blocks Unit 1", place: "Kannuru, Off Hennuru–Bagalur Road, Bangalore" },
    { kind: "Blocks", name: "Solid Blocks Unit 2", place: "Ettakodi, Off Hope Farm–Chikkatirupathi Road, Bangalore" },
    { kind: "Blocks", name: "Solid Blocks Unit 3", place: "Hosakote, Off Hosakote–Sulibele Road, Bangalore" },
    { kind: "Aggregates", name: "Crusher, Tekal", place: "Tekal, Malur Taluk" },
  ],
  fleet: [
    { value: 40, label: "Transit mixers", detail: "7, 8 & 9 m³ capacity" },
    { value: 9, label: "Concrete pumps", detail: "8 line pumps & 1 boom pump" },
    { value: 40, label: "Tipper trucks", detail: "10 & 12 wheelers" },
    { value: 13, label: "Support vehicles", detail: "3 Palfinger cranes & 10 transport trucks" },
  ],
  values: [
    {
      title: "Collaboration",
      text: "We believe in the power of teamwork and synergy, working together to achieve common goals and deliver consistent results.",
    },
    {
      title: "Commitment",
      text: "Our dedication to excellence drives us to consistently meet and exceed expectations, ensuring success.",
    },
    {
      title: "Quality & Trust",
      text: "We uphold the highest standards in everything we do, providing materials that assure durability and reliability, and building relationships on integrity and transparency.",
    },
  ],
};

export const yearsInBusiness = () => new Date().getFullYear() - site.founded;

/* ---------- Navigation (mirrors the reference site's structure) ---------- */

export type NavChild = { href: string; label: string };
export type NavItem = { href: string; label: string; children?: NavChild[] };

export const nav: NavItem[] = [
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about", label: "Our Story" },
      { href: "/about/mission-values", label: "Mission & Values" },
      { href: "/about/people", label: "Meet Our People" },
      { href: "/about/community", label: "In the Community" },
      { href: "/about/news", label: "News & Milestones" },
    ],
  },
  {
    href: "/products",
    label: "Products",
    children: [
      { href: "/products", label: "All Products" },
      { href: "/products/ready-mix-concrete", label: "Ready-Mix Concrete" },
      { href: "/products/concrete-solid-blocks", label: "Concrete Solid Blocks" },
      { href: "/products/aggregates", label: "Coarse & Fine Aggregates" },
    ],
  },
  {
    href: "/approach",
    label: "Approach",
    children: [
      { href: "/approach/quality", label: "Quality & Certification" },
      { href: "/plants", label: "Plants & Capacity" },
      { href: "/approach/fleet", label: "Fleet & Delivery" },
      { href: "/approach/technology", label: "Technology & Innovation" },
      { href: "/approach/sustainability", label: "Sustainability" },
    ],
  },
  {
    href: "/recognition",
    label: "Recognition",
    children: [
      { href: "/recognition/clients", label: "Our Clients" },
      { href: "/recognition/affiliations", label: "Awards & Affiliations" },
    ],
  },
  { href: "/vendors", label: "Vendors" },
  {
    href: "/careers",
    label: "Careers",
    children: [
      { href: "/careers/life", label: "Life at Sri Vari" },
      { href: "/careers", label: "Careers & Benefits" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

/* ---------- Clients (logos extracted from the current site) ---------- */

export const clients = [
  { slug: "century", name: "Century Real Estate" },
  { slug: "vajram", name: "Vajram" },
  { slug: "keya-homes", name: "Keya Homes" },
  { slug: "raja-housing", name: "Raja Housing Ltd." },
  { slug: "welspun-group", name: "Welspun Group" },
  { slug: "sanjeevini-group", name: "Sanjeevini Group" },
  { slug: "casagrand", name: "Casagrand" },
  { slug: "nikoo-bhartiya-city", name: "Nikoo Homes & Bhartiya City" },
  { slug: "radiance-realty", name: "Radiance Realty" },
  { slug: "affinity-projects", name: "Affinity Projects" },
  { slug: "bmrcl", name: "Bangalore Metro Rail Corporation Limited" },
  { slug: "disha-habitat", name: "Disha Habitat" },
  { slug: "birla-estates", name: "Birla Estates" },
  { slug: "sai-construction", name: "Sai Construction" },
  { slug: "m1-homes", name: "M1 Homes" },
  { slug: "mfar", name: "MFAR" },
  { slug: "divyasree", name: "DivyaSree" },
  { slug: "vascon", name: "Vascon" },
  { slug: "sattva", name: "Sattva" },
  { slug: "bbmp", name: "Bruhat Bengaluru Mahanagara Palike" },
  { slug: "bwssb", name: "BWSSB" },
  { slug: "meil", name: "Megha Engineering & Infrastructures Ltd." },
  { slug: "va-tech-wabag", name: "VA Tech Wabag" },
  { slug: "assetz", name: "Assetz" },
  { slug: "lw-builders", name: "L&W Builders" },
  { slug: "rohan-builders", name: "Rohan Builders" },
];

/* ---------- Certifications & affiliations ---------- */

export const affiliations = [
  {
    title: "ISO 9001:2015",
    text: "Our quality management system is ISO 9001:2015 certified.",
    image: "/images/cert-iso.jpg",
  },
  {
    title: "Quality Council of India (QCI)",
    text: "Certified by QCI, the national accreditation body for quality in India.",
    image: "/images/cert-qci.jpg",
  },
  {
    title: "RMC Capability Certification",
    text: "Our ready-mix plants hold RMC capability certification.",
    image: "/images/cert-rmcma.jpg",
  },
  {
    title: "Bureau Veritas audited",
    text: "Independently audited by Bureau Veritas, a global leader in testing and certification.",
  },
  {
    title: "RMCMA associate member",
    text: "Associate member of the Ready Mixed Concrete Manufacturers' Association.",
  },
  {
    title: "IS code compliant",
    text: "Aggregates meet IS 383:2016, and solid blocks comply with Indian Standards.",
  },
];

/* ---------- News & milestones ---------- */
// TODO(client): replace with real dated news. These are factual milestones from the current site.
export const news = [
  {
    slug: "certified-quality",
    category: "Quality",
    title: "ISO 9001:2015 and QCI certified",
    text: "Our ready-mix concrete is certified by QCI and ISO, audited by Bureau Veritas, and we are an associate member of RMCMA.",
    image: "/images/is-infra-conmix.jpg",
    href: "/recognition/affiliations",
  },
  {
    slug: "1-5-million",
    category: "Milestone",
    title: "Over 1.5 million m³ of concrete produced",
    text: "From M5 to M70 grades, SCC and SDC, delivered to developers, contractors, architects and government agencies.",
    image: "/images/rmc-pour-2.jpg",
    href: "/products/ready-mix-concrete",
  },
  {
    slug: "30000-blocks",
    category: "Capacity",
    title: "Up to 30,000 solid blocks a day",
    text: "Our block units across North and East Bangalore supply corporate builders, government projects and housing developments.",
    image: "/images/blocks-2.jpg",
    href: "/products/concrete-solid-blocks",
  },
];

/* ---------- Approach pages ---------- */

export type ApproachPage = {
  slug: string;
  title: string;
  kicker: string;
  intro: string;
  image: string;
  points: { title: string; text: string }[];
};

export const approachPages: ApproachPage[] = [
  {
    slug: "quality",
    title: "Quality & Certification",
    kicker: "Built to standard, proven by audit",
    intro:
      "Quality is the foundation of everything we make. Our systems and products are independently certified and audited, and our qualified quality team tests every stage.",
    image: "/images/strip-plant.jpg",
    points: [
      { title: "Certified systems", text: "ISO 9001:2015 and QCI certified, with RMC capability certification for our ready-mix plants." },
      { title: "Independently audited", text: "Audited by Bureau Veritas, and an associate member of the Ready Mixed Concrete Manufacturers' Association (RMCMA)." },
      { title: "Indian Standards", text: "Aggregates graded to IS 383:2016 and solid blocks compliant with IS standards." },
      { title: "Tested and consistent", text: "Block compressive strength, water absorption and density are tested, and our 3-stage crushing delivers consistent gradation." },
    ],
  },
  {
    slug: "fleet",
    title: "Fleet & Delivery",
    kicker: "Our own fleet. Our own schedule.",
    intro:
      "Concrete is time-critical. Owning transit mixers, pumps and tippers lets us control delivery from batching plant to pour, and keep your site on schedule.",
    image: "/images/strip-plant.jpg",
    points: [
      { title: "40 transit mixers", text: "7, 8 and 9 m³ capacity mixers for flexible batch sizes." },
      { title: "9 concrete pumps", text: "8 line pumps and 1 boom pump for placement at height and distance." },
      { title: "40 tipper trucks", text: "10 and 12 wheeler tippers moving aggregates and materials." },
      { title: "13 support vehicles", text: "3 Palfinger crane vehicles and 10 transport trucks for blocks and materials." },
    ],
  },
  {
    slug: "technology",
    title: "Technology & Innovation",
    kicker: "Modern machinery. Smarter concrete.",
    intro:
      "Modern construction equipment, advanced machinery and cutting-edge technology help us deliver products that go beyond conventional mixes.",
    image: "/images/strip-crusher.jpg",
    points: [
      { title: "Specialty concrete", text: "Self-compacting (SCC), Smart Dynamic Concrete (SDC), high-flow, AquaProof, Featherlite, fibre and colour-reinforced mixes." },
      { title: "High-strength capability", text: "Grades from M5 up to M70, with high-strength concrete up to 100+ MPa for bridges, metro and high-rise." },
      { title: "3-stage crushing", text: "Jaw crusher, cone crusher and vertical shaft impactor (VSI) produce cubical, well-graded aggregates." },
      { title: "Precision blocks", text: "High dimensional accuracy for a smoother plastering finish and faster laying." },
    ],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    kicker: "Materials that respect the environment",
    intro:
      "We aim to develop products that benefit infrastructure projects and, most importantly, the environment, and to enhance the efficiency and sustainability of the construction industry.",
    image: "/images/strip-crusher.jpg",
    points: [
      { title: "Environment-friendly blocks", text: "Our concrete solid blocks are made with the environment in mind." },
      { title: "Manufactured sand", text: "M-Sand and double-washed M-Sand supplied alongside P-Sand and graded aggregates." },
      { title: "Lighter, more efficient structures", text: "Featherlite concrete reduces dead load and improves thermal insulation." },
      { title: "Durable by design", text: "AquaProof and fibre-reinforced mixes extend service life and reduce maintenance." },
    ],
  },
];

export const getApproach = (slug: string) => approachPages.find((p) => p.slug === slug);
