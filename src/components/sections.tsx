import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ButtonLink, Container, Eyebrow } from "./ui";
import { Reveal, SplitLines } from "./motion";

/** Interior-page banner: full-bleed photo with the title bottom-left. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  position = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  position?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[24rem] items-end overflow-hidden bg-navy sm:min-h-[30rem] lg:min-h-[34rem]">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover [animation:kenburns_2.4s_var(--ease-out-expo)_both]"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/55 to-navy/10" />
      <Container className="pb-12 pt-32 sm:pb-16">
        {eyebrow && (
          <Reveal y={10}>
            <Eyebrow light>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <h1 className="font-display mt-5 max-w-5xl text-white t-page">
          <SplitLines lines={[title]} />
        </h1>
        {description && (
          <Reveal delay={0.4}>
            <p className="t-lead mt-6 max-w-2xl text-white/80">{description}</p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

/** Dark navy section with the reference site's vertical side label. */
export function DarkSection({
  label,
  tone = "navy",
  children,
  className,
}: {
  label?: string;
  tone?: "navy" | "navy-2";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={clsx("relative overflow-hidden text-white", tone === "navy" ? "bg-navy" : "bg-navy-2", className)}>
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      {label && (
        <div className="absolute left-8 top-24 hidden h-64 flex-col items-center gap-5 lg:flex">
          <span className="h-24 w-px bg-white/40" />
          <span className="text-[13px] font-semibold uppercase tracking-[0.3em] text-white/70 [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180">
            {label}
          </span>
        </div>
      )}
      <Container className={clsx("relative", label && "lg:pl-28")}>{children}</Container>
    </section>
  );
}

/** "Building Together" closing call-to-action band, used site-wide. Contact details live in the footer. */
export function ContactBand({
  title = "Building Together",
  description = "From foundations to finishes, what can we build together?",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <DarkSection className="py-20 sm:py-28">
      <Reveal>
        <h2 className="font-display t-page">{title}</h2>
        <p className="t-lead mt-6 max-w-xl text-white/70">{description}</p>
        <div className="mt-9">
          <ButtonLink href="/contact" variant="gold">
            Contact us
          </ButtonLink>
        </div>
      </Reveal>
    </DarkSection>
  );
}

/** Light content card with a photo on top (used for news / milestones). */
export function PhotoCard({
  image,
  category,
  title,
  text,
  href,
}: {
  image: string;
  category: string;
  title: string;
  text?: string;
  href: string;
}) {
  return (
    <Link href={href} className="group block h-full bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        <span className="absolute left-0 top-5 bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-navy">{category}</span>
      </div>
      <div className="border-b-2 border-line p-7 transition-colors duration-300 group-hover:border-gold">
        <h3 className="font-display text-navy t-h3">{title}</h3>
        {text && <p className="mt-3 leading-relaxed text-muted">{text}</p>}
      </div>
    </Link>
  );
}
