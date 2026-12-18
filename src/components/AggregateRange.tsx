"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Images, X } from "lucide-react";
import clsx from "clsx";
import { aggregateGallery } from "@/data/products";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Container, SectionHeading } from "./ui";

const featured = aggregateGallery.filter((i) => i.featured);

/**
 * "Every size and grade" section for the aggregates page.
 * - Left: size/grade chips. Hovering (or focusing / tapping) a chip pops its photo over the strip.
 * - Right: a 1x4 strip of featured photos, and a "View all images" button that opens a labelled gallery.
 */
export function AggregateRange() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const chipsRef = useRef<HTMLDivElement>(null);
  const source = useRef<"key" | "touch" | null>(null);
  const viewAllRef = useRef<HTMLButtonElement>(null);
  const current = aggregateGallery.find((i) => i.label === active) ?? null;

  // Touch: tapping anywhere outside the chips dismisses the preview.
  useEffect(() => {
    if (!active) return;
    const onDown = (e: PointerEvent) => {
      if (!chipsRef.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [active]);

  return (
    <section className="bg-fog py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Range"
              title="Every size and grade your site needs"
              description="Coarse aggregates in 6, 12, 20 and 40 mm, plus WMM, GSB and soling stone. Fine aggregates as M-Sand and P-Sand."
              size="md"
            />

            <div ref={chipsRef}>
              <Stagger className="mt-10 flex flex-wrap gap-3" gap={0.04}>
                {aggregateGallery.map((item) => {
                  const on = active === item.label;
                  return (
                    <StaggerItem key={item.label}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onPointerDown={(e) => {
                          if (e.pointerType !== "mouse") {
                            // touch / pen: tap toggles the preview
                            source.current = "touch";
                            setActive((a) => (a === item.label ? null : item.label));
                          }
                        }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActive(item.label);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === "mouse") setActive(null);
                        }}
                        onFocus={(e) => {
                          if (e.currentTarget.matches(":focus-visible")) {
                            source.current = "key";
                            setActive(item.label);
                          }
                        }}
                        onBlur={() => {
                          if (source.current === "key") {
                            source.current = null;
                            setActive(null);
                          }
                        }}
                        className={clsx(
                          "inline-block cursor-pointer border px-5 py-3 text-sm font-bold uppercase tracking-[0.1em] transition-colors duration-200",
                          on ? "border-gold bg-gold text-navy" : "border-line bg-white text-navy hover:border-gold hover:bg-gold",
                        )}
                      >
                        {item.label}
                      </button>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>

            <p className="mt-5 text-sm text-muted">
              <span className="[@media(hover:none)]:hidden">Hover over</span>
              <span className="hidden [@media(hover:none)]:inline">Tap</span> a size or grade to preview it.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            {/* 1x4 strip, with a hover preview that pops over it */}
            <div className="relative aspect-[16/11] overflow-hidden bg-navy">
              <div className="grid h-full grid-cols-4 gap-1.5 bg-fog">
                {featured.map((f) => (
                  <figure key={f.label} className="relative overflow-hidden bg-navy">
                    <Image
                      src={f.image}
                      alt={f.alt}
                      fill
                      // each tall cell shows a slice of a full 4:3 photo, so the
                      // photo itself renders about as wide as the whole strip
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      quality={90}
                      className="object-cover object-center"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent px-1 pb-2 pt-8 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-white sm:text-[12px]">
                      {f.label}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <AnimatePresence>
                {current && (
                  <motion.figure
                    key={current.label}
                    className="pointer-events-none absolute inset-0 bg-navy"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={current.image}
                      alt={current.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      quality={90}
                      className="object-cover object-center"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-5 pb-4 pt-14 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
                      {current.label}
                    </figcaption>
                  </motion.figure>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-6 flex justify-center">
              <button
                ref={viewAllRef}
                type="button"
                onClick={() => setOpen(true)}
                className="group inline-flex items-center gap-3 border-2 border-navy px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-navy transition-colors duration-300 hover:bg-navy hover:text-white"
              >
                <Images size={17} />
                View all images
                <span className="text-navy/50 transition-colors group-hover:text-white/60">({aggregateGallery.length})</span>
              </button>
            </div>
          </Reveal>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <Gallery
            onClose={() => {
              setOpen(false);
              viewAllRef.current?.focus();
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/** Full-screen gallery of every size and grade, each with its label. */
function Gallery({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="All aggregate sizes and grades"
      className="fixed inset-0 z-[70] overflow-y-auto bg-navy"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="sticky top-0 z-10 border-b border-white/10 bg-navy/95 backdrop-blur-sm">
        <div className="mx-auto flex h-20 w-full max-w-[104rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-gold">Aggregates</p>
            <h2 className="font-display t-h4 text-white">All sizes &amp; grades</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="grid size-11 place-items-center border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[104rem] px-5 py-10 sm:px-8 lg:px-14 lg:py-14">
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {aggregateGallery.map((item, i) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.4), ease: [0.16, 1, 0.3, 1] }}
            >
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-2">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="mt-3 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.16em] text-white">
                  <span className="h-0.5 w-6 bg-gold" />
                  {item.label}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
