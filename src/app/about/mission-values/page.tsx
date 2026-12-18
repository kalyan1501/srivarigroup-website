import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, DarkSection, PageHero } from "@/components/sections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Mission & Values",
  description: "The mission, vision, purpose and core values that guide Sri Vari Group.",
  alternates: { canonical: "/about/mission-values" },
};

const statements = [
  {
    title: "Our Mission",
    points: [
      "To provide the highest quality civil construction materials that empower our clients to build with confidence and durability.",
      "To deliver exceptional service, innovative solutions and reliable products that meet industry standards.",
      "To foster strong partnerships that support the successful completion of infrastructure projects.",
    ],
  },
  {
    title: "Our Vision",
    points: [
      "To be the leading provider of innovative and sustainable civil construction materials, shaping the future of infrastructure with excellence and integrity.",
      "To contribute through our products and solutions to resilient, advanced communities and a better built environment for generations to come.",
    ],
  },
  {
    title: "Our Purpose",
    points: [
      "To deliver high-quality, reliable construction materials that support the successful completion of infrastructure projects.",
      "To enhance the efficiency and sustainability of the construction industry through innovation, exceptional customer service and a commitment to environmental stewardship.",
    ],
  },
];

export default function MissionValuesPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Mission & Values" description="What we stand for, and how we work." image="/images/strip-plant.jpg" />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="space-y-16">
            {statements.map((s, i) => (
              <Reveal key={s.title}>
                <div className="grid gap-8 border-t-2 border-navy pt-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span className="text-sm font-bold tracking-[0.2em] text-gold-deep">0{i + 1}</span>
                    <h2 className="font-display mt-3 text-navy t-h2">{s.title}</h2>
                  </div>
                  <ul className="t-lead space-y-5 text-ink/80 lg:col-span-8">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-4">
                        <span className="mt-3 h-0.5 w-5 shrink-0 bg-gold" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <DarkSection label="Core values" className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading light title="Collaboration. Commitment. Quality & Trust." />
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {site.values.map((v, i) => (
            <StaggerItem key={v.title} className="border-t-2 border-gold pt-6">
              <span className="text-sm font-bold tracking-[0.2em] text-white/45">0{i + 1}</span>
              <h3 className="font-display mt-3 t-h3">{v.title}</h3>
              <p className="t-body mt-4 text-white/70">{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </DarkSection>

      <ContactBand />
    </>
  );
}
