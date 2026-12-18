import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, PageHero, PhotoCard } from "@/components/sections";
import { news } from "@/data/site";

export const metadata: Metadata = {
  title: "News & Milestones",
  description: "Milestones, certifications and updates from Sri Vari Group.",
  alternates: { canonical: "/about/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="About" title="News & Milestones" description="Certifications, capacity and the milestones that mark our progress." image="/images/strip-plant.jpg" />

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Latest" title="Sri Vari at a glance" />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <StaggerItem key={n.slug}>
                <PhotoCard image={n.image} category={n.category} title={n.title} text={n.text} href={n.href} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
