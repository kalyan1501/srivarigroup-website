"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site, type NavItem } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The mobile menu is hidden from the xl breakpoint up, so close it (and
  // release the scroll lock) if the window is resized to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 80rem)");
    const onChange = () => {
      if (mq.matches) {
        setOpen(false);
        setExpanded(null);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isActive = (item: NavItem) =>
    pathname === item.href ||
    pathname.startsWith(item.href + "/") ||
    !!item.children?.some((c) => c.href !== "/" && (pathname === c.href || pathname.startsWith(c.href + "/")));

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-300",
          scrolled ? "border-line shadow-[0_8px_30px_-18px_rgba(7,13,51,0.35)]" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-20 w-full max-w-[104rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 2xl:gap-8 2xl:px-14">
          <Logo />

          {/* Desktop navigation with hover / keyboard dropdowns */}
          <nav className="hidden items-center xl:flex" aria-label="Primary">
            {nav.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.children ? item.children[0].href : item.href}
                  className={clsx(
                    "relative flex items-center gap-1 whitespace-nowrap px-2.5 py-7 text-[13px] 2xl:px-3.5 font-semibold uppercase tracking-[0.14em] transition-colors",
                    isActive(item) ? "text-brand" : "text-navy hover:text-brand",
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown size={13} className="transition-transform duration-300 group-hover:rotate-180" />}
                  <span
                    className={clsx(
                      "absolute inset-x-2.5 bottom-5 h-0.5 2xl:inset-x-3.5 origin-left bg-gold transition-transform duration-300",
                      isActive(item) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full min-w-64 translate-y-2 border-t-2 border-gold bg-white opacity-0 shadow-[0_30px_60px_-20px_rgba(7,13,51,0.35)] transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((c) => (
                      <Link
                        key={c.href + c.label}
                        href={c.href}
                        className={clsx(
                          "block border-b border-line/70 px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors last:border-0 hover:bg-fog hover:text-brand",
                          pathname === c.href ? "text-brand" : "text-navy",
                        )}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-4 2xl:gap-6">
            <a href={`tel:${site.phones[0].tel}`} className="hidden shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-navy 2xl:flex">
              <Phone size={15} className="text-gold" />
              {site.phones[0].display}
            </a>
            <Link
              href="/contact"
              className="hidden shrink-0 whitespace-nowrap bg-gold px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white sm:inline-block"
            >
              Get a quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center text-navy xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-navy pt-20 xl:hidden"
          >
            <nav className="px-5 pb-12 pt-4 sm:px-8" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.45 }}
                  className="border-b border-white/10"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                        className="font-display flex w-full items-center justify-between py-5 text-white t-h3"
                        aria-expanded={expanded === item.label}
                      >
                        {item.label}
                        <ChevronDown size={22} className={clsx("text-gold transition-transform", expanded === item.label && "rotate-180")} />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-5 pl-1">
                              {item.children.map((c) => (
                                <Link key={c.href + c.label} href={c.href} className="block py-2.5 text-base font-medium uppercase tracking-[0.1em] text-white/70 hover:text-gold">
                                  {c.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} className="font-display block py-5 text-white t-h3">
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link href="/contact" className="bg-gold px-6 py-4 text-center text-[13px] font-bold uppercase tracking-[0.14em] text-navy">
                  Get a quote
                </Link>
                <a href={`tel:${site.phones[0].tel}`} className="border-2 border-white/40 px-6 py-4 text-center text-[13px] font-bold uppercase tracking-[0.14em] text-white">
                  Call {site.phones[0].display}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
