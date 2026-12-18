"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ReadMore } from "./ui";

export type Slide = {
  image: string;
  category: string;
  title: string;
  place: string;
  text: string;
  href: string;
};

/** Full-bleed feature carousel with caption bar, arrows, dots and autoplay. */
export function Carousel({ slides, interval = 7000 }: { slides: Slide[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -20% 0px" });

  const go = useCallback((d: number) => setIndex((i) => (i + d + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || reduce || !inView) return;
    const t = setInterval(() => go(1), interval);
    return () => clearInterval(t);
  }, [paused, reduce, inView, go, interval]);

  const slide = slides[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      ref={ref}
      className="relative isolate h-[34rem] overflow-hidden bg-navy text-white sm:h-[40rem] lg:h-[44rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured products and plants"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image src={slide.image} alt={slide.title} fill sizes="100vw" className="object-cover" priority={index === 0} />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/65 to-navy/10" />

      <div className="mx-auto flex h-full w-full max-w-[88rem] flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-14 lg:px-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
            aria-live="polite"
          >
            <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-gold">{slide.category}</p>
            <h3 className="font-display mt-4 t-h2">{slide.title}</h3>
            <p className="mt-4 flex items-center gap-4 text-base">
              <span className="font-semibold">{slide.place}</span>
            </p>
            <p className="t-body mt-4 max-w-xl text-white/80">{slide.text}</p>
            <ReadMore href={slide.href} light className="mt-6">
              Read more
            </ReadMore>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between border-t border-white/20 pt-6">
          <div className="flex items-center gap-3" role="tablist" aria-label="Choose slide">
            {slides.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${s.title}`}
                onClick={() => setIndex(i)}
                className="group relative h-6 w-10"
              >
                <span className={`absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 transition-colors ${i === index ? "bg-gold" : "bg-white/35 group-hover:bg-white/70"}`} />
              </button>
            ))}
            <span className="ml-3 text-sm font-semibold tabular-nums text-white/70">
              {pad(index + 1)} / {pad(slides.length)}
            </span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous slide" className="grid size-12 place-items-center border border-white/40 transition-colors hover:border-gold hover:bg-gold hover:text-navy">
              <ArrowLeft size={20} />
            </button>
            <button onClick={() => go(1)} aria-label="Next slide" className="grid size-12 place-items-center border border-white/40 transition-colors hover:border-gold hover:bg-gold hover:text-navy">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
