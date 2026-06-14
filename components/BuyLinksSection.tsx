"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Car,
  ExternalLink,
  MapPin,
  Settings2,
  ShieldCheck
} from "lucide-react";

const links = [
  {
    title: "New & Used Porsche",
    text: "Official Porsche Finder inventory for Germany.",
    href: "https://finder.porsche.com/de/de-DE/search",
    icon: Car
  },
  {
    title: "Configure Your Porsche",
    text: "Official Porsche Car Configurator model start.",
    href: "https://models.porsche.com/de-DE/model-start",
    icon: Settings2
  },
  {
    title: "Porsche Approved",
    text: "Official certified pre-owned overview and used-car search.",
    href: "https://www.porsche.com/germany/approvedused/porscheapproved/usedcar/",
    icon: ShieldCheck
  },
  {
    title: "Find a Porsche Center",
    text: "Official dealer search for Porsche centers and consultation.",
    href: "https://www.porsche.com/de/de-DE/dealersearch/",
    icon: MapPin
  },
  {
    title: "Luxury Pre-Owned Market",
    text: "Reputable German marketplace overview on AutoScout24.",
    href: "https://www.autoscout24.de/auto/porsche/",
    icon: Building2
  },
  {
    title: "Book a Test Drive",
    text: "Use the official dealer search to contact a local center.",
    href: "https://www.porsche.com/de/de-DE/dealersearch/",
    icon: ExternalLink
  }
];

export default function BuyLinksSection() {
  return (
    <section id="buy" className="relative overflow-hidden py-20 md:py-32">
      <div className="section-shell">
        <motion.div
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.72 }}
        >
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Buy Porsche
            </p>
            <h2 className="font-display mt-4 max-w-4xl text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
              Curated official destinations.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-silver">
            Links open externally and lead to official Porsche destinations wherever
            possible, with selected reputable marketplaces clearly separated.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-border group flex min-h-[250px] flex-col rounded-lg p-6 transition duration-300 hover:border-gold/50 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ delay: index * 0.06, duration: 0.6 }}
                whileHover={{ y: -7 }}
              >
                <div className="flex items-center justify-between">
                  <Icon className="text-gold" size={28} strokeWidth={1.6} aria-hidden="true" />
                  <ExternalLink
                    className="text-silver transition group-hover:translate-x-1 group-hover:text-gold"
                    size={18}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display mt-10 text-4xl text-platinum">{link.title}</h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-silver">{link.text}</p>
                <span className="mt-auto pt-8 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Open destination
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
