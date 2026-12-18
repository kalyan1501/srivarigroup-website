import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, PageHero } from "@/components/sections";
import { affiliations } from "@/data/site";

export const metadata: Metadata = {
  title: "Awards & Affiliations",
  description: "ISO 9001:2015, QCI, RMC capability certification, Bureau Veritas audit and RMCMA membership.",
  alternates: { canonical: "/recognition/affiliations" },
};

export default function AffiliationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recognition"
        title="Awards & Affiliations"
        description="Certified, audited and accountable: the standards behind every batch."
        image="/images/strip-plant.jpg"
      />
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Certifications" title="Quality you can verify" />
          </Reveal>
          <Stagger className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {affiliations.map((a) => (
              <StaggerItem key={a.title} className="bg-white">
                <article className="flex h-full flex-col border-b-4 border-transparent p-8 transition-colors duration-300 hover:border-gold sm:p-10">
                  <div className="grid h-24 place-items-center">
                    {a.image ? (
                      <Image src={a.image} alt={a.title} width={156} height={60} className="h-auto max-h-20 w-auto object-contain" />
                    ) : (
                      <span className="grid size-16 place-items-center bg-navy text-gold">
                        <ShieldCheck size={30} />
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-6 text-navy t-h3">{a.title}</h3>
                  <p className="t-body mt-3 text-muted">{a.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
