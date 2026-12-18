import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { EnquiryForm, type FieldDef } from "@/components/EnquiryForm";
import { ContactBand, DarkSection, PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Careers & Benefits",
  description: "Join the Sri Vari Group team. See open positions and send us your profile.",
  alternates: { canonical: "/careers" },
};

const reasons = [
  { title: "Experienced leadership", text: "Founders and managers with decades of civil construction expertise to learn from." },
  { title: "Modern plants & equipment", text: "Well-maintained batching plants, block units and crushers, with advanced machinery." },
  { title: "Long-term relationships", text: "We value people and partners for the long run, and every opportunity with great passion." },
  { title: "Growth with the company", text: "Work across ready-mix concrete, solid blocks and aggregates as the group expands." },
];

const fields: FieldDef[] = [
  { name: "name", label: "Full name", required: true, placeholder: "Your name" },
  { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "+91" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
  { name: "role", label: "Role / department", placeholder: "e.g. Quality, Plant operator, Sales" },
  { name: "experience", label: "Experience", placeholder: "e.g. 5 years" },
  { name: "location", label: "Current location", placeholder: "City / area" },
  { name: "message", label: "About you", type: "textarea", placeholder: "A few lines about your experience. You can attach your resume to the email." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Careers & Benefits"
        description="Build your career with a trusted name in construction materials."
        image="/images/strip-team.jpg"
      />

      {/* Open positions - Phase 2 replaces this with live jobs from the admin panel */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Open positions" title="Current openings" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-start gap-5 border border-line bg-fog p-8 sm:flex-row sm:items-center sm:p-12">
              <span className="grid size-16 shrink-0 place-items-center bg-navy text-gold">
                <Briefcase size={28} />
              </span>
              <div>
                <h3 className="font-display text-navy t-h3">No openings listed right now</h3>
                <p className="t-body mt-2 max-w-2xl text-muted">
                  New roles are posted here as they open. Send us your profile below and we&apos;ll contact you when a suitable role comes up.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <DarkSection label="Why Sri Vari" className="py-20 sm:py-28">
        <Reveal>
          <SectionHeading light title="Why work with us" />
        </Reveal>
        <Stagger className="mt-14 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
          {reasons.map((r, i) => (
            <StaggerItem key={r.title} className="bg-navy p-8 sm:p-10">
              <span className="text-sm font-bold tracking-[0.2em] text-gold">0{i + 1}</span>
              <h3 className="font-display mt-4 t-h3">{r.title}</h3>
              <p className="t-body mt-3 text-white/70">{r.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </DarkSection>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Send your profile"
                title="Don't see your role?"
                description="Tell us about yourself and the work you do. We'll keep your details and reach out when there's a match."
                size="md"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <EnquiryForm
                title="Send your profile"
                fields={fields}
                greeting="Hello Sri Vari Group, I'd like to be considered for a role."
                subject="Career enquiry"
                to="info@srivarigroup.net"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactBand title="Questions?" description="Talk to our team about careers at Sri Vari Group." />
    </>
  );
}
