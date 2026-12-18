import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-14", className)}>{children}</div>;
}

export function Eyebrow({ children, light, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={clsx(
        "flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.22em]",
        light ? "text-gold" : "text-brand",
        className,
      )}
    >
      <span className="h-0.5 w-8 bg-gold" />
      {children}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "navy" | "outline" | "outline-light";
  className?: string;
};

const variants = {
  gold: "bg-gold text-navy hover:bg-white",
  navy: "bg-navy text-white hover:bg-brand",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  "outline-light": "border-2 border-white/60 text-white hover:border-gold hover:bg-gold hover:text-navy",
};

export function ButtonLink({ href, children, variant = "gold", className }: ButtonProps) {
  const cls = clsx(
    "group inline-flex items-center justify-center gap-3 px-7 py-4 text-[13px] font-bold uppercase tracking-[0.14em] transition-colors duration-300",
    variants[variant],
    className,
  );
  const inner = (
    <>
      {children}
      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Text link with arrow, used for "Read more". */
export function ReadMore({ href, children = "Read more", light, className }: { href: string; children?: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em]",
        light ? "text-white hover:text-gold" : "text-navy hover:text-brand",
        className,
      )}
    >
      {children}
      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light,
  className,
  size = "lg",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  light?: boolean;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div className={clsx("max-w-3xl", className)}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        className={clsx(
          "font-display",
          eyebrow && "mt-5",
          size === "lg" ? "t-h2" : "t-h3",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={clsx("t-lead mt-6", light ? "text-white/70" : "text-muted")}>{description}</p>
      )}
    </div>
  );
}
