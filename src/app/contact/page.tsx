import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/sections";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Get a Quote",
  description: "Request a quote for ready-mix concrete, solid blocks or aggregates. Call, email or message Sri Vari Group in Hoskote, Bengaluru.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Us"
        description="Tell us what you're building. We'll respond with pricing, grades and delivery availability."
        image="/images/strip-plant.jpg"
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Suspense fallback={<div className="h-[40rem] border border-line bg-fog" />}>
                <QuoteForm />
              </Suspense>
            </Reveal>

            <Reveal delay={0.1} className="space-y-px lg:col-span-5">
              <div className="space-y-px border border-line bg-line">
                <Card icon={<Phone size={20} />} title="Call us">
                  {site.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="group block py-2">
                      <span className="text-xl block font-semibold text-navy transition-colors group-hover:text-brand">{p.display}</span>
                      <span className="text-muted">
                        {p.name} · {p.role}
                      </span>
                    </a>
                  ))}
                </Card>
                <Card icon={<Mail size={20} />} title="Email">
                  <a href={`mailto:${site.email.sales}`} className="t-body block py-1 font-semibold text-navy hover:text-brand">
                    {site.email.sales} <span className="text-sm font-normal text-muted">· sales</span>
                  </a>
                  <a href={`mailto:${site.email.info}`} className="t-body block py-1 font-semibold text-navy hover:text-brand">
                    {site.email.info} <span className="text-sm font-normal text-muted">· general</span>
                  </a>
                </Card>
                <Card icon={<MapPin size={20} />} title="Head office">
                  <a href={site.address.mapLink} target="_blank" rel="noopener noreferrer" className="leading-relaxed text-ink/80 hover:text-brand">
                    {site.address.full}
                  </a>
                </Card>
                <iframe
                  title="Sri Vari Group head office on Google Maps"
                  src={site.address.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-72 w-full bg-white grayscale transition-[filter] duration-500 hover:grayscale-0"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function Card({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white p-7">
      <div className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.18em] text-brand">
        <span className="grid size-10 place-items-center bg-navy text-gold">{icon}</span>
        {title}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
