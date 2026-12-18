import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { EnquiryForm, type FieldDef } from "@/components/EnquiryForm";
import { ContactBand, PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Vendors & Partners",
  description: "Partner with Sri Vari Group. Register your interest as a vendor, transporter or supplier.",
  alternates: { canonical: "/vendors" },
};

// TODO(client): confirm vendor categories you actually procure.
const categories = [
  { title: "Transport & logistics", text: "Tippers, trailers and transport partners." },
  { title: "Equipment & spares", text: "Plant machinery, parts and maintenance." },
  { title: "Materials & admixtures", text: "Cement, admixtures, fibres, pigments and other inputs." },
  { title: "Services", text: "Testing, fabrication, safety and site services." },
];

const fields: FieldDef[] = [
  { name: "company", label: "Company name", required: true, placeholder: "Your company" },
  { name: "contact", label: "Contact person", required: true, placeholder: "Name" },
  { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+91" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@company.com" },
  { name: "category", label: "Category", type: "select", options: categories.map((c) => c.title) },
  { name: "location", label: "Location", placeholder: "City / area" },
  { name: "message", label: "What do you offer?", type: "textarea", placeholder: "Products, services, capacity, experience" },
];

export default function VendorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Vendors"
        title="Vendors & Partners"
        description="We value long-term relationships with our vendors and partners, and welcome new ones."
        image="/images/strip-plant.jpg"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Work with us"
                  title="Grow with Sri Vari"
                  description="Rather than a vendor, we see partners who understand our needs and commit to excellence. Tell us about your business and we'll be in touch."
                  size="md"
                />
              </Reveal>
              <Stagger className="mt-10 divide-y divide-line border-y border-line">
                {categories.map((c, i) => (
                  <StaggerItem key={c.title} className="flex gap-5 py-5">
                    <span className="text-sm font-bold tracking-[0.2em] text-gold-deep">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-navy t-h4">{c.title}</h3>
                      <p className="mt-1 text-muted">{c.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <Reveal delay={0.1} className="lg:col-span-7">
              <EnquiryForm
                title="Register as a vendor"
                intro="Share a few details and our team will contact you."
                fields={fields}
                greeting="Hello Sri Vari Group, I'd like to register as a vendor / partner."
                subject="Vendor registration"
                to={"info@srivarigroup.net"}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
