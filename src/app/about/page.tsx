import type { Metadata } from "next";
import Image from "next/image";
import { Container, ButtonLink, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero, ContactBand } from "@/components/sections";
import { site, yearsInBusiness } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded in 2002 in Bengaluru, Sri Vari Group is a trusted supplier of ready-mix concrete, solid blocks and aggregates to builders, developers and contractors.",
  alternates: { canonical: "/about" },
};

const reasons = [
  "Exceptional quality",
  "Customer-centric approach",
  "Reliable service delivery",
  "Professional expert team",
  "Competitive pricing",
  "Experienced leadership",
  "Innovative & sustainable solutions",
  "Reliability and trust",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Our Story"
        title="Our Story"
        description="A trusted partner for corporate builders, contractors and developers, built on innovation, sustainability and excellence."
        image="/images/hero-plant.webp"
        position="50% 45%"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <Reveal className="t-lead space-y-6 text-ink/80 lg:col-span-7">
              <h2 className="font-display text-navy t-h2">Our history</h2>
              <p>
                Founded in {site.founded}, Sri Vari Group has grown into a respected name in the construction-materials industry.
                Our headquarters are in Bangalore, and we draw on the experience of founders who bring decades of expertise in
                civil construction.
              </p>
              <p>
                Subject-matter experts, a dedicated quality team and an operations team, together with well-maintained plants,
                machinery and equipment, contribute to our success. We focus on long-term relationships with customers and
                vendors, and value every opportunity with great passion.
              </p>
              <p>
                Our range of ready-mix concrete, concrete solid blocks and coarse &amp; fine aggregates serves a wide array of
                construction needs, helping ensure project success.
              </p>
              <div className="pt-4">
                <ButtonLink href="/about/mission-values" variant="navy">
                  Mission &amp; Values
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={0.15} className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -bottom-4 -right-4 size-28 bg-gold sm:-bottom-6 sm:-right-6" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden bg-fog">
                  <Image src="/images/is-infra-conmix.jpg" alt="I S Infra Conmix batching plant with transit mixers" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Facts */}
      <section className="bg-fog py-14">
        <Container>
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { v: `${site.founded}`, l: "Founded" },
              { v: `${yearsInBusiness()}+`, l: "Years in business" },
              { v: "1.5M+ m³", l: "Concrete produced" },
              { v: "M5–M70", l: "Concrete grades" },
            ].map((f) => (
              <div key={f.l}>
                <dt className="font-display text-brand t-stat">{f.v}</dt>
                <dd className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted">{f.l}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why choose us"
                title="Choose a partner, not just a vendor"
                description="We understand your needs and are committed to delivering excellence in every aspect of civil construction materials."
              />
            </Reveal>
            <Stagger className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7" gap={0.05}>
              {reasons.map((r, i) => (
                <StaggerItem key={r} className="flex items-baseline gap-5 border-b border-line py-6">
                  <span className="text-sm font-bold tracking-[0.2em] text-gold-deep">0{i + 1}</span>
                  <span className="font-display text-navy t-h4">{r}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
