"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { assetPath } from "./assetPath";

const story = [
  {
    title: "Crafted for emotion.",
    text: "Every surface is treated as a moment: the sweep of a shoulder line, the glow of a cockpit, the silence before acceleration."
  },
  {
    title: "Engineered for precision.",
    text: "The experience balances restraint and response, pairing premium editorial space with fast, deliberate interaction."
  },
  {
    title: "Designed for the road ahead.",
    text: "Electric power, digital interfaces and driver-focused ergonomics are framed as one confident future-facing system."
  }
];

export default function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "8%"]);

  return (
    <section id="experience" ref={ref} className="relative isolate overflow-hidden py-20 md:py-32">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.56fr_0.44fr]">
          <motion.div
            className="premium-border relative min-h-[620px] overflow-hidden rounded-lg"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <motion.div className="absolute inset-0" style={{ y: imageY }}>
              <Image
                src={assetPath("/media/tunnel-motion.png")}
                alt="Generic sports car silhouette moving through a modern tunnel"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/[0.24] to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <h2 className="font-display max-w-2xl text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
                Where performance becomes art.
              </h2>
            </div>
          </motion.div>

          <div className="grid content-center gap-4">
            {story.map((item, index) => (
              <motion.article
                key={item.title}
                className="premium-border rounded-lg p-6 md:p-8"
                initial={{ opacity: 0, x: 34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.08, duration: 0.7, ease: "easeOut" }}
              >
                <span className="text-xs font-semibold text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-5 text-4xl text-platinum">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-silver">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
