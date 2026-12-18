import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, DarkSection, PageHero } from "@/components/sections";
import { approachPages, getApproach } from "@/data/site";

export function generateStaticParams() {
  return approachPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getApproach(slug);
  if (!page) return {};
  return { title: page.title, description: page.intro, alternates: { canonical: `/approach/${page.slug}` } };
}

export default async function ApproachDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getApproach(slug);
  if (!page) notFound();
  const others = approachPages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <PageHero eyebrow="Our approach" title={page.title} description={page.kicker} image={page.image} />

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <p className="t-lead max-w-4xl text-ink/85">{page.intro}</p>
          </Reveal>
        </Container>
      </section>

      <DarkSection label={page.title} className="py-20 sm:py-28">
        <Stagger className="grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
          {page.points.map((p, i) => (
            <StaggerItem key={p.title} className="bg-navy p-8 sm:p-12">
              <span className="text-sm font-bold tracking-[0.2em] text-gold">0{i + 1}</span>
              <h3 className="font-display mt-4 t-h3">{p.title}</h3>
              <p className="t-body mt-4 text-white/70">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </DarkSection>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading size="md" title="More on our approach" />
          <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="bg-white">
                <Link href={`/approach/${o.slug}`} className="font-display block p-6 text-navy transition-colors hover:bg-fog hover:text-brand sm:p-8 t-h4">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
