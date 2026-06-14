"use client";

import { animate, motion, useInView } from "framer-motion";
import {
  Armchair,
  Gauge,
  MonitorSmartphone,
  ShieldCheck,
  Wind,
  Zap
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const techItems = [
  {
    icon: Gauge,
    title: "Performance",
    text: "Responsive power delivery, chassis clarity and composure at speed.",
    value: 92,
    suffix: "%"
  },
  {
    icon: Wind,
    title: "Aerodynamics",
    text: "Airflow surfaces imagined for stability, cooling and visual tension.",
    value: 14,
    suffix: "%"
  },
  {
    icon: Zap,
    title: "Electric Power",
    text: "Instant torque concepts and intelligent energy management.",
    value: 800,
    suffix: "V"
  },
  {
    icon: Armchair,
    title: "Interior Craft",
    text: "Layered materials, ambient light and tactile driver-first controls.",
    value: 18,
    suffix: "h"
  },
  {
    icon: MonitorSmartphone,
    title: "Digital Cockpit",
    text: "Interfaces designed for fast scanning and calm decision-making.",
    value: 3,
    suffix: "D"
  },
  {
    icon: ShieldCheck,
    title: "Safety & Control",
    text: "A concept blend of traction logic, assistance and driver confidence.",
    value: 360,
    suffix: "deg"
  }
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });

    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function TechnologySection() {
  return (
    <section id="technology" className="relative overflow-hidden py-20 md:py-32">
      <div className="section-shell">
        <motion.div
          className="grid gap-10 lg:grid-cols-[0.36fr_0.64fr]"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.78 }}
        >
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Technology
            </p>
            <h2 className="font-display mt-4 max-w-md text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
              Innovation with purpose.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-silver">
              A concept technology layer built for storytelling: measurable, cinematic
              and deliberately non-official.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {techItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className="premium-border rounded-lg p-6 transition duration-300 hover:border-gold/45 hover:bg-white/[0.08]"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.05, duration: 0.55 }}
                >
                  <div className="flex items-start justify-between gap-5">
                    <Icon className="mt-1 text-gold" size={26} strokeWidth={1.6} aria-hidden="true" />
                    <p className="font-display text-4xl text-platinum">
                      <AnimatedNumber value={item.value} suffix={item.suffix} />
                    </p>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold text-platinum">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-silver">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
