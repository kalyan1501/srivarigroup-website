"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { concreteTypes } from "@/data/products";

/** "What are you building?" -> recommended concrete family. */
export function ConcreteFinder() {
  const [active, setActive] = useState(concreteTypes[0].id);
  const current = concreteTypes.find((t) => t.id === active)!;

  return (
    <div className="grid gap-px border border-line bg-line lg:grid-cols-12">
      <div className="bg-white lg:col-span-5" role="tablist" aria-label="What are you building?">
        {concreteTypes.map((t) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(t.id)}
              className={clsx(
                "relative flex w-full items-center justify-between border-b border-line px-6 py-5 text-left text-[15px] font-bold uppercase tracking-[0.1em] transition-colors last:border-0",
                selected ? "bg-navy text-white" : "text-navy hover:bg-fog",
              )}
            >
              {t.application}
              <ArrowRight size={17} className={clsx("transition-all", selected ? "translate-x-0 text-gold opacity-100" : "-translate-x-2 opacity-0")} />
            </button>
          );
        })}
      </div>

      <div className="bg-fog p-7 sm:p-12 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-brand">Recommended mix</p>
            <h3 className="font-display mt-3 text-navy t-h3">{current.name}</h3>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold-deep">{current.spec}</p>
            <p className="t-body mt-6 text-ink/80">{current.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {current.uses.map((u) => (
                <li key={u} className="border border-line bg-white px-3 py-1.5 text-sm text-muted">
                  {u}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={`/contact?product=Ready-Mix%20Concrete&mix=${encodeURIComponent(current.name)}`}
                className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Request this mix
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="text-sm text-muted">A starting point only. Our technical team confirms the right grade for your design.</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
