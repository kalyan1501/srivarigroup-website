import type { Metadata } from "next";
import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, PageHero } from "@/components/sections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Meet Our People",
  description: "The leadership and teams behind Sri Vari Group.",
  alternates: { canonical: "/about/people" },
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

export default function PeoplePage() {
  return (
    <>
      <PageHero eyebrow="About" title="Meet Our People" description="Experienced leadership and expert teams across quality, operations and delivery." image="/images/strip-team.jpg" />

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Leadership" title="Our management team" />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {site.leadership.map((p) => (
              <StaggerItem key={p.name}>
                {/* TODO(client): replace initials with portraits */}
                <div className="group">
                  <div className="font-display relative grid aspect-[4/5] place-items-center overflow-hidden bg-fog text-7xl text-navy/20 transition-colors duration-500 group-hover:bg-navy group-hover:text-gold">
                    {initials(p.name)}
                    <span className="absolute bottom-0 left-0 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
                  </div>
                  <h3 className="font-display mt-5 text-navy t-h3">{p.name}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-muted">{p.role}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-fog py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                <Image src="/images/team.jpg" alt="The Sri Vari Group team at the plant" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-navy t-h2">One team, many specialists</h2>
              <p className="t-lead mt-6 text-ink/80">
                Our subject-matter experts, quality team and operations team work together with well-maintained plants,
                machinery and equipment. Their experience is what lets us deliver consistent products and dependable service.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
