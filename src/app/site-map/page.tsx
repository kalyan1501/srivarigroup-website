import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/sections";
import { nav } from "@/data/site";

export const metadata: Metadata = {
  title: "Sitemap",
  alternates: { canonical: "/site-map" },
};

export default function SiteMapPage() {
  return (
    <>
      <PageHero eyebrow="Explore" title="Sitemap" image="/images/strip-team.jpg" />
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Link href="/" className="font-display text-navy hover:text-brand t-h3">
                Home
              </Link>
            </div>
            {nav.map((item) => (
              <div key={item.label}>
                <Link href={item.children ? item.children[0].href : item.href} className="font-display text-navy hover:text-brand t-h3">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mt-4 space-y-2 border-l-2 border-gold pl-4">
                    {item.children.map((c) => (
                      <li key={c.href + c.label}>
                        <Link href={c.href} className="t-body text-muted hover:text-brand">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
