"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { assetPath } from "./assetPath";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[calc(100svh_-_24px)] items-end overflow-hidden pb-16 pt-32"
    >
      <motion.div className="absolute inset-0 -z-20" style={{ scale: imageScale }}>
        <Image
          src={assetPath("/media/hero-road.png")}
          alt="Generic luxury sports coupe on a dark alpine road"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.58)_38%,rgba(0,0,0,0.18)_72%,rgba(0,0,0,0.6)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-52 bg-gradient-to-t from-carbon via-carbon/82 to-transparent"
      />

      <motion.div
        className="section-shell grid items-end gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(320px,0.34fr)]"
        style={{ y: textY, opacity }}
      >
        <div>
          <motion.h1
            className="font-display metal-text max-w-5xl text-balance text-[clamp(4.2rem,10vw,10.8rem)] font-normal leading-[0.86] tracking-normal"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Precision in Motion.
          </motion.h1>
          <motion.p
            className="mt-8 max-w-2xl text-balance text-base leading-8 text-silver md:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.8, ease: "easeOut" }}
          >
            A cinematic Porsche-inspired digital experience built for speed, luxury and
            emotion.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.8, ease: "easeOut" }}
          >
            <MagneticButton href="#models">Explore Models</MagneticButton>
            <MagneticButton href="#buy" variant="secondary">
              Find Your Porsche
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          className="premium-border hidden rounded-lg p-5 backdrop-blur-xl lg:block"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold">
            Inofficial showcase
          </p>
          <p className="mt-4 text-sm leading-7 text-silver">
            An independent concept experience using generated, brand-neutral media and
            curated official buying destinations.
          </p>
          <div className="mt-5 h-px bg-metal-line" />
          <dl className="mt-5 grid grid-cols-3 gap-4 text-center">
            {[
              ["6", "Concept models"],
              ["3D", "Motion scene"],
              ["0", "Logo copies"]
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl text-platinum">{value}</dt>
                <dd className="mt-1 text-[0.62rem] uppercase tracking-[0.16em] text-silver">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
    </section>
  );
}
