import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/sections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sri Vari Group handles personal information.",
  alternates: { canonical: "/privacy" },
};

/*
 * TODO(client): draft only. Have the policy reviewed by your legal advisor before launch,
 * and expand it when the careers/admin system (resume storage) goes live (India DPDP Act 2023).
 */
const sections = [
  {
    title: "Information we collect",
    text: "When you contact us, request a quote, register as a vendor or send your profile, we receive the details you choose to share, such as your name, phone number, email address, company and message. If you apply for a role, this may include your resume and work history.",
  },
  {
    title: "How we use it",
    text: "We use your information only to respond to your enquiry, provide quotes and services, manage vendor relationships and consider job applications. We do not sell your personal information.",
  },
  {
    title: "How requests are sent",
    text: "Our enquiry forms open WhatsApp or your email app with your message prepared, so the information you send is handled by those services under their own privacy policies.",
  },
  {
    title: "Retention and your choices",
    text: "We keep information only as long as needed for the purpose it was shared. You can ask us to correct or delete your information at any time by writing to us.",
  },
  {
    title: "Contact",
    text: `Questions about privacy? Email ${site.email.info} or write to ${site.address.full}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" image="/images/strip-plant.jpg" />
      <section className="py-20 sm:py-24">
        <Container className="max-w-4xl">
          <div className="space-y-12">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-navy t-h3">{s.title}</h2>
                <p className="t-body mt-4 text-ink/80">{s.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
