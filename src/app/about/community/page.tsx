import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "In the Community",
  description: "How Sri Vari Group builds responsibly for the communities and environment around us.",
  alternates: { canonical: "/about/community" },
};

// TODO(client): add real community / CSR initiatives, photos and dates here.
const commitments = [
  {
    title: "Building communities",
    text: "Our materials go into homes, metro rail, water and civic infrastructure across Bengaluru. We aim to support resilient, advanced communities for generations to come.",
  },
  {
    title: "Environmental stewardship",
    text: "We develop products that benefit infrastructure projects and, most importantly, the environment, from environment-friendly solid blocks to manufactured sand.",
  },
  {
    title: "Local partnerships",
    text: "Our plants and fleet are rooted in North and East Bangalore. We work with local vendors and transport partners, and build relationships that last.",
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageHero eyebrow="About" title="In the Community" description="We build for the people and places around us." image="/images/strip-crusher.jpg" />

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our commitment"
              title="Rooted in Bengaluru"
              description="Sri Vari Group is a local company with decades of experience. Our responsibility to the community and the environment is part of how we work."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
            {commitments.map((c, i) => (
              <StaggerItem key={c.title} className="border-t-2 border-line pt-8 transition-colors hover:border-gold">
                <span className="text-sm font-bold tracking-[0.2em] text-muted">0{i + 1}</span>
                <h3 className="font-display mt-3 text-navy t-h3">{c.title}</h3>
                <p className="t-body mt-4 text-muted">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
