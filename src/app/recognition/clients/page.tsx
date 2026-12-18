import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ClientsGrid } from "@/components/ClientLogos";
import { ContactBand, PageHero } from "@/components/sections";
import { clients } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Clients",
  description: "Developers, builders and government bodies across Bengaluru who trust Sri Vari Group for ready-mix concrete, blocks and aggregates.",
  alternates: { canonical: "/recognition/clients" },
};

// TODO(client): add written testimonials / client quotes when available.
export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recognition"
        title="Our Clients"
        description="Corporate builders, developers, contractors and government bodies trust us with their projects."
        image="/images/strip-team.jpg"
      />
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={`${clients.length} of our clients`} title="Trusted by Bengaluru's leading names" />
          </Reveal>
          <Reveal delay={0.1} className="mt-14">
            <ClientsGrid />
          </Reveal>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
