import type { Metadata } from "next";
import Image from "next/image";
import { Container, ReadMore } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { PageHero, ContactBand } from "@/components/sections";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Ready-mix concrete (M5–M70), concrete solid blocks and coarse & fine aggregates from Sri Vari Group, Bengaluru.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Our Products"
        description="Three product lines, one standard of quality: IS-compliant, consistently graded and delivered on time."
        image="/images/rmc-pour.jpg"
        position="50% 55%"
      />

      <section className="py-16 sm:py-24">
        <Container className="space-y-20 sm:space-y-28">
          {products.map((p, i) => (
            <Reveal key={p.slug}>
              <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="group relative aspect-[16/10] overflow-hidden bg-navy">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                    <span className="absolute left-0 top-6 bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy">{p.index}</span>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-brand">{p.category}</p>
                  <h2 className="font-display mt-4 text-navy t-h2">{p.name}</h2>
                  <p className="t-body mt-6 text-muted">{p.short}</p>
                  <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-6">
                    {p.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="font-display text-navy t-h3">{f.value}</dt>
                        <dd className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-muted">{f.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <ReadMore href={`/products/${p.slug}`} className="mt-8">
                    View details
                  </ReadMore>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <ContactBand title="Need a quote?" description="Share your grade, quantity and site location. We'll get back with pricing and delivery slots." />
    </>
  );
}
