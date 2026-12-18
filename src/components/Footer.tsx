import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "./ui";
import { site } from "@/data/site";

const links = [
  { href: "/products", label: "Our Products" },
  { href: "/careers", label: "Careers" },
  { href: "/vendors", label: "Vendors" },
  { href: "/contact", label: "Contact Us" },
];

/** Column heading: every column uses this so the headings share one baseline. */
function ColumnTitle({ icon: Icon, children }: { icon: typeof MapPin; children: React.ReactNode }) {
  return (
    <h3 className="font-display t-h4 flex h-7 items-center gap-3 text-white">
      <Icon size={20} className="shrink-0 text-gold" />
      {children}
    </h3>
  );
}

const itemText = "text-[15px] leading-6 text-white/75";
const subText = "mt-1 block text-[13px] leading-5 text-white/45";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container>
        <div className="border-t border-white/10 pt-12 sm:pt-14">
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Contact details: three equal columns */}
            <div className="grid gap-x-10 gap-y-12 pb-12 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3 lg:pb-16">
              <div>
                <ColumnTitle icon={MapPin}>Head Office</ColumnTitle>
                <a
                  href={site.address.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 block transition-colors hover:text-gold ${itemText}`}
                >
                  {site.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </a>
              </div>

              <div>
                <ColumnTitle icon={Phone}>Call</ColumnTitle>
                <ul className="mt-5 space-y-5">
                  {site.phones.map((p) => (
                    <li key={p.tel}>
                      <a href={`tel:${p.tel}`} className={`font-semibold text-white transition-colors hover:text-gold ${itemText}`}>
                        {p.display}
                      </a>
                      <span className={subText}>
                        {p.name} · {p.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <ColumnTitle icon={Mail}>Email</ColumnTitle>
                <ul className="mt-5 space-y-5">
                  <li>
                    <a href={`mailto:${site.email.sales}`} className={`font-semibold text-white transition-colors hover:text-gold ${itemText}`}>
                      {site.email.sales}
                    </a>
                    <span className={subText}>Sales &amp; quotes</span>
                  </li>
                  <li>
                    <a href={`mailto:${site.email.info}`} className={`font-semibold text-white transition-colors hover:text-gold ${itemText}`}>
                      {site.email.info}
                    </a>
                    <span className={subText}>General enquiries</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Explore, set off by a vertical divider on desktop */}
            <div className="pb-12 sm:col-span-2 lg:col-span-3 lg:border-l lg:border-white/10 lg:pb-16 lg:pl-12">
              <h3 className="flex h-7 items-center text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">Explore</h3>
              <ul className="mt-5 space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block text-[15px] font-medium uppercase leading-6 tracking-[0.08em] text-white/75 transition-colors hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-6 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
            <Logo light className="[&_img]:h-8" />
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <ul className="flex items-center gap-3">
              <li>
                <Link href="/privacy" className="transition-colors hover:text-gold">
                  Privacy Policy
                </Link>
              </li>
              <li aria-hidden="true" className="h-3 w-px bg-white/25" />
              <li>
                <Link href="/site-map" className="transition-colors hover:text-gold">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>
          <p>
            Web Design by{" "}
            <a href="https://www.iamkalyan.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              www.iamkalyan.com
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
