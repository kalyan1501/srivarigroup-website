import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ContactBand, PageHero } from "@/components/sections";
import { approachPages } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "Quality, delivery, technology and sustainability: how Sri Vari Group delivers construction materials you can rely on.",
  alternates: { canonical: "/approach" },
};

const extra = [
  { slug: "/plants", title: "Plants & Capacity", kicker: "Strategically placed across North & East Bangalore", image: "/images/crusher-2.webp" },
];

export default function ApproachPage() {
  const cards = [
    { href: `/approach/${approachPages[0].slug}`, title: approachPages[0].title, kicker: approachPages[0].kicker, image: "/images/is-infra-conmix.jpg" },
    { href: extra[0].slug, title: extra[0].title, kicker: extra[0].kicker, image: extra[0].image },
    { href: `/approach/${approachPages[1].slug}`, title: approachPages[1].title, kicker: approachPages[1].kicker, image: "/images/rmc-trucks.jpg" },
    { href: `/approach/${approachPages[2].slug}`, title: approachPages[2].title, kicker: approachPages[2].kicker, image: "/images/crusher-aerial.jpg" },
    { href: `/approach/${approachPages[3].slug}`, title: approachPages[3].title, kicker: approachPages[3].kicker, image: "/images/blocks-2.jpg" },
  ];
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="Our Approach"
        description="We are a quality-first materials partner that prioritizes reliability."
        image="/images/strip-plant.jpg"
      />
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="How we work" title="Five things that set us apart" />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, i) => (
              <StaggerItem key={c.href}>
                <Link href={c.href} className="group block h-full bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                    <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                    <span className="absolute left-0 top-5 bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy">0{i + 1}</span>
                  </div>
                  <div className="border-b-2 border-line p-7 transition-colors group-hover:border-gold">
                    <h3 className="font-display text-navy t-h3">{c.title}</h3>
                    <p className="mt-3 text-muted">{c.kicker}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-navy">
                      Read more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
