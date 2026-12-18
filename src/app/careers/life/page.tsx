import type { Metadata } from "next";
import Image from "next/image";
import { Container, ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ContactBand, PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Life at Sri Vari",
  description: "Our culture, our people and how we work at Sri Vari Group.",
  alternates: { canonical: "/careers/life" },
};

export default function LifePage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Life at Sri Vari" description="Our difference starts with our team." image="/images/strip-team.jpg" />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="absolute -bottom-4 -left-4 size-28 bg-gold sm:-bottom-6 sm:-left-6" aria-hidden="true" />
                <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                  <Image src="/images/team.jpg" alt="The Sri Vari Group team" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="t-lead space-y-6 text-ink/80">
              <h2 className="font-display text-navy t-h2">Built on people</h2>
              <p>
                At Sri Vari Group, our commitment to long-term relationships extends beyond customers and partners into our
                workplace. Subject-matter experts, a dedicated quality team and an operations team work side by side on
                well-maintained plants and equipment.
              </p>
              <p>
                We value collaboration, commitment, and quality and trust, and we approach every opportunity with great passion.
              </p>
              <div className="pt-3">
                <ButtonLink href="/careers" variant="navy">
                  Careers &amp; Benefits
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactBand title="Join us" description="Be part of the team strengthening Bengaluru's foundations." />
    </>
  );
}
