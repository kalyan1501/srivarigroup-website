import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, DarkSection, PageHero } from "@/components/sections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Plants & Capacity",
  description:
    "RMC batching plants, solid block units and a crusher across North and East Bangalore, plus our own fleet of transit mixers, pumps and tippers.",
  alternates: { canonical: "/plants" },
};

const groups = [
  { kind: "RMC", title: "Ready-mix concrete plants", image: "/images/is-infra-conmix.jpg" },
  { kind: "Blocks", title: "Solid block units", image: "/images/blocks-2.jpg" },
  { kind: "Aggregates", title: "Crushing & aggregates", image: "/images/crusher-2.webp" },
];

const mapLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export default function PlantsPage() {
  return (
    <>
      <PageHero
        eyebrow="Approach"
        title="Plants & Capacity"
        description="Modern machinery and strategically placed facilities across North and East Bangalore keep supply close to your site."
        image="/images/strip-crusher.jpg"
      />

      <section className="py-20 sm:py-28">
        <Container className="space-y-20 sm:space-y-28">
          {groups.map((g, gi) => {
            const items = site.facilities.filter((f) => f.kind === g.kind);
            return (
              <div key={g.kind} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`lg:col-span-5 ${gi % 2 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                    <Image src={g.image} alt={g.title} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                    <span className="absolute left-0 top-6 bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy">0{gi + 1}</span>
                  </div>
                </Reveal>
                <div className="lg:col-span-7">
                  <Reveal>
                    <h2 className="font-display text-navy t-h2">{g.title}</h2>
                  </Reveal>
                  <Stagger className="mt-8 divide-y divide-line border-y border-line" gap={0.07}>
                    {items.map((f) => (
                      <StaggerItem key={f.name}>
                        <a
                          href={mapLink(`${f.name} ${f.place}`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-6 py-6"
                        >
                          <div>
                            <h3 className="font-display text-navy transition-colors group-hover:text-brand t-h3">{f.name}</h3>
                            <p className="mt-1 text-muted">{f.place}</p>
                          </div>
                          <span className="grid size-11 shrink-0 place-items-center border border-line text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-gold">
                            <MapPin size={18} />
                          </span>
                        </a>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <DarkSection label="Fleet" className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading light title="Our own trucks, mixers and pumps" description="Owning the fleet means we control delivery timing from batching plant to pour." />
        </Reveal>
        <Stagger className="mt-14 grid grid-cols-2 gap-px border border-white/15 bg-white/15 lg:grid-cols-4">
          {site.fleet.map((f) => (
            <StaggerItem key={f.label} className="bg-navy p-6 sm:p-10">
              <p className="font-display text-gold t-stat">
                <CountUp to={f.value} />
              </p>
              <p className="t-body mt-4 font-semibold">{f.label}</p>
              <p className="mt-1 text-sm text-white/55">{f.detail}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </DarkSection>

      <ContactBand />
    </>
  );
}
