import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, DarkSection, PageHero } from "@/components/sections";
import { ConcreteFinder } from "@/components/ConcreteFinder";
import { AggregateRange } from "@/components/AggregateRange";
import { blockSpecs, concreteTypes, crushingStages, getProduct, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.short,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <PageHero eyebrow={`Products · ${product.index}`} title={product.name} description={product.category} image={product.image} position="50% 55%" />

      {/* Intro + key facts */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="t-lead text-ink/80">{product.intro}</p>
              <div className="mt-9">
                <ButtonLink href={`/contact?product=${encodeURIComponent(product.name)}`} variant="gold">
                  Request a quote
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <dl className="grid grid-cols-3 gap-4 border-y-2 border-navy py-8 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-line lg:border-0 lg:py-0">
                {product.facts.map((f) => (
                  <div key={f.label} className="lg:flex lg:items-baseline lg:justify-between lg:py-5">
                    <dt className="font-display text-brand t-stat">{f.value}</dt>
                    <dd className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-muted sm:text-sm lg:mt-0">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {product.slug === "ready-mix-concrete" && <ConcreteSection />}
      {product.slug === "concrete-solid-blocks" && <BlocksSection />}
      {product.slug === "aggregates" && <AggregatesSection />}

      {/* Advantages */}
      <DarkSection label="Advantages" className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading light title={`Why choose Sri Vari ${product.slug === "aggregates" ? "aggregates" : product.slug === "concrete-solid-blocks" ? "blocks" : "concrete"}`} />
          </Reveal>
          <Stagger className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7" gap={0.07}>
            {product.advantages.map((a) => (
              <StaggerItem key={a} className="flex items-start gap-5 py-6">
                <span className="mt-1 grid size-6 shrink-0 place-items-center bg-gold text-navy">
                  <Check size={15} strokeWidth={3} />
                </span>
                <p className="t-lead">{a}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </DarkSection>

      {/* Other products */}
      <section className="bg-fog py-16 sm:py-20">
        <Container>
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-brand">Also from Sri Vari</p>
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/products/${o.slug}`} className="group relative flex items-center justify-between gap-6 overflow-hidden bg-white p-6 sm:p-8">
                <div className="flex items-center gap-5">
                  <div className="relative size-20 shrink-0 overflow-hidden bg-navy">
                    <Image src={o.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <span className="font-display text-navy t-h3">{o.name}</span>
                </div>
                <span className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-navy transition-colors group-hover:text-brand">
                  View
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand title="Need a quote?" description="Share your grade, quantity and site location. We'll get back with pricing and delivery slots." />
    </>
  );
}

function ConcreteSection() {
  return (
    <>
      <section className="bg-fog py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Mix finder" title="What are you building?" description="Pick your application and see which of our seven concrete families fits." />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <ConcreteFinder />
          </Reveal>
        </Container>
      </section>

      <section id="types" className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Concrete families"
              title="Seven ways to get the performance you need"
              description="Plus Self-Compacting Concrete (SCC) and Smart Dynamic Concrete (SDC), in grades from M5 to M70."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2" gap={0.06}>
            {concreteTypes.map((t, i) => (
              <StaggerItem key={t.id} className="h-full bg-white">
                <article className="group h-full border-b-4 border-transparent p-7 transition-colors duration-300 hover:border-gold sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-navy t-h3">{t.name}</h3>
                    <span className="text-sm font-bold tracking-[0.2em] text-muted">0{i + 1}</span>
                  </div>
                  <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-gold-deep">{t.spec}</p>
                  <p className="t-body mt-4 text-muted">{t.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {t.uses.map((u) => (
                      <li key={u} className="bg-fog px-3 py-1.5 text-sm text-ink/70">
                        {u}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}

function BlocksSection() {
  return (
    <section className="bg-fog py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Specifications" title="Solid block sizes & test data" description="Average values from our block testing." />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full min-w-[40rem] text-left">
              <thead>
                <tr className="bg-navy text-xs font-bold uppercase tracking-[0.14em] text-white">
                  <th className="p-5 sm:p-6">Size L × H × W (mm)</th>
                  <th className="p-5 sm:p-6">Thickness</th>
                  <th className="p-5 sm:p-6">Compressive strength (N/mm²)</th>
                  <th className="p-5 sm:p-6">Water absorption (%)</th>
                  <th className="p-5 sm:p-6">Density (kg/m³)</th>
                </tr>
              </thead>
              <tbody>
                {blockSpecs.map((b) => (
                  <tr key={b.size} className="t-body border-b border-line last:border-0 hover:bg-fog">
                    <td className="p-5 font-semibold text-navy sm:p-6">{b.size}</td>
                    <td className="p-5 sm:p-6">
                      <span className="bg-gold px-3 py-1 text-sm font-bold text-navy">{b.inch}</span>
                    </td>
                    <td className="p-5 sm:p-6">{b.strength}</td>
                    <td className="p-5 sm:p-6">{b.absorption}</td>
                    <td className="p-5 sm:p-6">{b.density}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-navy">
              <Image src="/images/blocks-2.jpg" alt="Solid block manufacturing yard" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <p className="t-lead text-ink/80">
              Manufactured at our units across North and East Bangalore for corporate construction companies, government projects
              and housing developments. Dimensional accuracy helps deliver a smoother finish for plastering.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function AggregatesSection() {
  return (
    <>
      <AggregateRange />

      <DarkSection label="Process" className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading
            light
            title="Three-stage crushing for consistent gradation"
            description="Manufactured from crushed parent rock, which bonds better in concrete and gives a cubical particle shape."
          />
        </Reveal>
        <Stagger className="mt-14 grid gap-px border border-white/15 bg-white/15 md:grid-cols-3">
          {crushingStages.map((s, i) => (
            <StaggerItem key={s.name} className="bg-navy p-8">
              <span className="text-sm font-bold tracking-[0.2em] text-gold">STAGE 0{i + 1}</span>
              <h3 className="font-display mt-5 t-h3">{s.name}</h3>
              <p className="mt-3 text-white/60">{s.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.1}>
          <p className="t-body mt-10 max-w-3xl text-white/65">
            Graded to IS 383:2016. Used as base material in foundations, roads, rails, culverts and bridges. 12 mm and 20 mm with
            M-Sand make quality PCC, RCC, high-flow and high-strength concrete.
          </p>
        </Reveal>
      </DarkSection>
    </>
  );
}
