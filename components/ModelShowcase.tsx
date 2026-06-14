"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

type Model = {
  name: string;
  summary: string;
  specs: {
    power: string;
    sprint: string;
    speed: string;
    drive: string;
  };
};

const models: Model[] = [
  {
    name: "911 Carrera",
    summary: "A distilled sports-car idea for purists: compact, precise and endlessly composed.",
    specs: { power: "392 PS", sprint: "4.1 s", speed: "294 km/h", drive: "Rear-wheel" }
  },
  {
    name: "Taycan Turbo",
    summary: "Electric force shaped with grand-tourer calm and instant, silent response.",
    specs: { power: "680 PS", sprint: "3.2 s", speed: "260 km/h", drive: "Electric AWD" }
  },
  {
    name: "Panamera",
    summary: "Executive luxury with a performance pulse and a long-distance silhouette.",
    specs: { power: "520 PS", sprint: "3.8 s", speed: "300 km/h", drive: "AWD hybrid" }
  },
  {
    name: "Cayenne",
    summary: "A high-command touring concept with confident stance and daily authority.",
    specs: { power: "470 PS", sprint: "4.7 s", speed: "275 km/h", drive: "All-wheel" }
  },
  {
    name: "Macan",
    summary: "Compact energy, clean surfacing and a city-ready performance character.",
    specs: { power: "402 PS", sprint: "5.2 s", speed: "240 km/h", drive: "Electric AWD" }
  },
  {
    name: "718 Cayman",
    summary: "A focused mid-engine concept tuned for lightness, balance and connection.",
    specs: { power: "350 PS", sprint: "4.4 s", speed: "285 km/h", drive: "Rear-wheel" }
  }
];

export default function ModelShowcase() {
  return (
    <section id="models" className="relative overflow-hidden py-20 md:py-32">
      <div className="section-shell">
        <motion.div
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Models
            </p>
            <h2 className="font-display mt-4 max-w-4xl text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
              Performance in every form.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-silver">
            Concept/showcase figures only. They are written to evoke a product range,
            not to state official Porsche specifications.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {models.map((model, index) => (
            <motion.article
              key={model.name}
              className="premium-border group relative min-h-[430px] overflow-hidden rounded-lg p-6 transition duration-500 hover:border-gold/40"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.06, duration: 0.65, ease: "easeOut" }}
              whileHover={{ y: -8, rotateX: 1.4, rotateY: -1.1 }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-6 top-20 h-44 rounded-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent blur-2xl transition duration-500 group-hover:via-gold/[0.18]"
              />
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-display text-4xl text-platinum">{model.name}</h3>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-silver">
                      {model.summary}
                    </p>
                  </div>
                  <span className="text-xs text-gold/80">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <dl className="mt-12 grid grid-cols-2 border-y border-white/10">
                  {[
                    ["Power", model.specs.power],
                    ["0-100 km/h", model.specs.sprint],
                    ["Top speed", model.specs.speed],
                    ["Drive", model.specs.drive]
                  ].map(([label, value]) => (
                    <div key={label} className="border-white/10 px-0 py-4 odd:border-r odd:pr-4 even:pl-4 [&:nth-child(n+3)]:border-t">
                      <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-silver">
                        {label}
                      </dt>
                      <dd className="mt-2 text-sm font-semibold text-platinum">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto grid gap-3 pt-8">
                  <MagneticButton href="#experience" variant="secondary" className="w-full">
                    View Details
                  </MagneticButton>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <MagneticButton
                      href="https://models.porsche.com/de-DE/model-start"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      className="w-full px-4"
                    >
                      Configure Similar Model
                    </MagneticButton>
                    <MagneticButton
                      href="https://finder.porsche.com/de/de-DE/search"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      className="w-full px-4"
                    >
                      Find Available Cars
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
