"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Models", href: "#models" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Technology", href: "#technology" },
  { label: "Buy Porsche", href: "#buy" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={[
        "fixed left-3 right-3 top-4 z-50 mx-auto max-w-[1500px] transition-all duration-500",
        scrolled ? "top-2" : "top-4"
      ].join(" ")}
    >
      <nav
        aria-label="Primary navigation"
        className={[
          "premium-border flex items-center justify-between rounded-full px-4 backdrop-blur-2xl transition-all duration-500 md:px-6",
          scrolled ? "min-h-14 bg-black/[0.68]" : "min-h-16 bg-black/[0.42]"
        ].join(" ")}
      >
        <a
          href="#home"
          aria-label="Stuttgart Performance Gallery home"
          className="group flex min-w-0 flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="truncate text-sm font-semibold uppercase tracking-[0.36em] text-platinum md:text-base">
            Stuttgart
          </span>
          <span className="truncate text-[0.58rem] font-semibold uppercase tracking-[0.42em] text-gold">
            Performance Gallery
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-silver transition hover:text-platinum focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://finder.porsche.com/de/de-DE/search"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-platinum transition hover:border-gold/70 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Finder
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-platinum transition hover:border-gold/60 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="premium-border mt-3 overflow-hidden rounded-lg bg-black/90 p-2 backdrop-blur-2xl lg:hidden"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between rounded-lg px-4 text-sm font-semibold uppercase tracking-[0.18em] text-platinum transition hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
              >
                {item.label}
                <span aria-hidden="true" className="h-px w-8 bg-gold/70" />
              </motion.a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
