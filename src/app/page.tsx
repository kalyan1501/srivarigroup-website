import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { ButtonLink, Container, SectionHeading, ReadMore } from "@/components/ui";
import { CountUp, Reveal, SplitLines, Stagger, StaggerItem } from "@/components/motion";
import { Carousel, type Slide } from "@/components/Carousel";
import { ClientsMarquee } from "@/components/ClientLogos";
import { ContactBand, DarkSection, PhotoCard } from "@/components/sections";
import { news, site, yearsInBusiness } from "@/data/site";

const slides: Slide[] = [
  {
    image: "/images/rmc-pour.jpg",
    category: "Ready-Mix Concrete",
    title: "I S Infra Conmix",
    place: "Hoskote · Kannuru · Ettakodi, Bengaluru",
    text: "M5 to M70 grades, self-compacting and specialty mixes, batched at three plants and delivered by our own fleet.",
    href: "/products/ready-mix-concrete",
  },
  {
    image: "/images/blocks-1.jpg",
    category: "Concrete Solid Blocks",
    title: "Sri Vari Bricks & Concrete Products",
    place: "North & East Bangalore",
    text: "IS-compliant solid blocks in 4, 6 and 8 inch sizes with high dimensional accuracy, up to 30,000 blocks a day.",
    href: "/products/concrete-solid-blocks",
  },
  {
    image: "/images/crusher-aerial.jpg",
    category: "Coarse & Fine Aggregates",
    title: "Crushed Stone, M-Sand & P-Sand",
    place: "Tekal, Malur Taluk",
    text: "Graded to IS 383:2016 through 3-stage crushing for consistent gradation and cubical particle shape.",
    href: "/products/aggregates",
  },
  {
    image: "/images/crusher-2.webp",
    category: "Plants & Capacity",
    title: "Plants Across Bengaluru",
    place: "RMC · Solid Blocks · Crusher",
    text: "Batching plants, block units and a crushing plant placed close to Bengaluru's construction corridors.",
    href: "/plants",
  },
];

const approach = [
  {
    title: "Quality",
    text: "ISO 9001:2015 and QCI certified, audited by Bureau Veritas, and built to Indian Standards. Quality is checked at every stage.",
    href: "/approach/quality",
  },
  {
    title: "Reliability",
    text: "Our own transit mixers, pumps and tippers keep your pour on schedule, from batching plant to site.",
    href: "/approach/fleet",
  },
  {
    title: "Relationships",
    text: "We build long-term relationships with customers and partners, and value every opportunity with great passion.",
    href: "/recognition/clients",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd />

      {/* HERO */}
      <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-navy" style={{ height: "calc(100svh - 5rem)" }}>
        <Image
          src="/images/hero-plant.webp"
          alt="The Sri Vari Group team in front of the I S Infra Conmix batching plant and transit mixer fleet"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[50%_60%] [animation:kenburns_2.8s_var(--ease-out-expo)_both]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/40 to-navy/0" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-navy/80 to-transparent" />
        <Container className="pb-14 sm:pb-20">
          <h1 className="font-display text-white t-hero">
            <SplitLines lines={["Strengthening", "Foundations"]} />
          </h1>
          <Reveal delay={0.6}>
            <p className="t-lead mt-6 max-w-xl text-white/85">
              Premium ready-mix concrete, solid blocks and aggregates for Bengaluru&apos;s builders, since {site.founded}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="gold">
                Get a quote
              </ButtonLink>
              <ButtonLink href="/products" variant="outline-light">
                Our products
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
        <div className="absolute bottom-6 right-6 hidden text-white/70 sm:block sm:right-10" aria-hidden="true">
          <ChevronDown size={28} className="[animation:bob_2s_ease-in-out_infinite]" />
        </div>
      </section>

      {/* WHY SRI VARI */}
      <DarkSection label="Why Sri Vari" className="py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display t-h2">
              Building Bengaluru,
              <br />
              <span className="text-gold">since {site.founded}</span>
            </h2>
            <p className="t-lead mt-8 max-w-2xl text-white/75">
              Sri Vari Group is a trusted construction-materials partner for corporate builders, contractors and developers.
              Founded in {site.founded} and headquartered in Bangalore, we supply premium ready-mix concrete, concrete solid
              blocks and coarse &amp; fine aggregates, with a commitment to quality, innovation and sustainability.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="gold">
                About Sri Vari
              </ButtonLink>
              <ButtonLink href="/about/mission-values" variant="outline-light">
                Mission &amp; Values
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -left-4 -top-4 size-28 bg-gold sm:-left-6 sm:-top-6" aria-hidden="true" />
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-2">
                <Image src="/images/team.jpg" alt="Sri Vari Group team at the plant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <Reveal delay={0.1}>
          <dl className="mt-20 grid grid-cols-2 border-y border-white/15 md:grid-cols-4">
            {[
              { node: <CountUp to={yearsInBusiness()} suffix="+" />, label: "Years in business" },
              { node: <CountUp to={1.5} decimals={1} suffix="M+" />, label: "m³ concrete produced" },
              { node: <CountUp to={30000} />, label: "Solid blocks per day" },
              { node: <span className="whitespace-nowrap">M5–M70</span>, label: "Concrete grades" },
            ].map((s, i) => (
              <div key={s.label} className={`px-1 py-8 sm:px-8 ${i % 2 ? "border-l border-white/15" : ""} ${i > 1 ? "border-t border-white/15 md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-white/15" : ""}`}>
                <dt className="font-display text-gold t-stat">{s.node}</dt>
                <dd className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-white/65">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Values */}
        <div className="mt-20">
          <Reveal>
            <h2 className="font-display t-h2">
              Collaboration. Commitment. <span className="text-gold">Quality &amp; Trust.</span>
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-10 md:grid-cols-3">
            {site.values.map((v, i) => (
              <StaggerItem key={v.title} className="border-t-2 border-gold pt-6">
                <span className="text-sm font-bold tracking-[0.2em] text-white/45">0{i + 1}</span>
                <h3 className="font-display mt-3 t-h3">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </DarkSection>

      {/* FEATURE CAROUSEL */}
      <Carousel slides={slides} />

      {/* APPROACH */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="We are a quality-first materials partner that prioritizes reliability"
            />
          </Reveal>
          <Stagger className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
            {approach.map((a, i) => (
              <StaggerItem key={a.title} className="group border-t-2 border-line pt-8 transition-colors duration-300 hover:border-gold">
                <span className="text-sm font-bold tracking-[0.2em] text-muted">0{i + 1}</span>
                <h3 className="font-display mt-3 text-navy t-h3">{a.title}</h3>
                <p className="t-body mt-4 text-muted">{a.text}</p>
                <ReadMore href={a.href} className="mt-6" />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* CAREERS + CULTURE */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image src="/images/strip-team.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy/80" />
        <Container className="py-20 sm:py-28">
          <Reveal>
            <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-gold">Careers + Culture</p>
            <h2 className="font-display mt-5 max-w-4xl t-h2">Our difference starts with our team</h2>
            <p className="t-lead mt-7 max-w-3xl text-white/80">
              Subject-matter experts, a dedicated quality team and an experienced operations team, backed by well-maintained
              plants and equipment, drive our success. We value long-term relationships, and every opportunity, with great passion.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/careers/life" variant="gold">
                Life at Sri Vari
              </ButtonLink>
              <ButtonLink href="/careers" variant="outline-light">
                Careers &amp; Benefits
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CLIENTS */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Our clients" title="Trusted by Bengaluru's leading builders" />
          </Reveal>
        </Container>
        <Reveal delay={0.1} className="mt-14">
          <ClientsMarquee />
        </Reveal>
        <Container className="mt-12">
          <ReadMore href="/recognition/clients">View all clients</ReadMore>
        </Container>
      </section>

      {/* MILESTONES */}
      <section className="bg-fog py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Sri Vari at a glance" title="Milestones & recognition" />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <StaggerItem key={n.slug}>
                <PhotoCard image={n.image} category={n.category} title={n.title} href={n.href} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/hero-plant.webp`,
    logo: `${site.url}/brand/logo.png`,
    email: site.email.info,
    telephone: site.phones.map((p) => p.tel),
    foundingDate: String(site.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Sri Kateramma Temple, Allapanahalli Village & Kallahalli Village",
      addressLocality: "Hoskote, Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "562114",
      addressCountry: "IN",
    },
    areaServed: "Bengaluru",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
