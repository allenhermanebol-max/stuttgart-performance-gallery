"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { assetPath } from "./assetPath";

const images: Array<{
  src: `/${string}`;
  alt: string;
  title: string;
}> = [
  {
    src: "/media/hero-road.png",
    alt: "Generic luxury coupe on a wet alpine road",
    title: "Alpine Night"
  },
  {
    src: "/media/studio-sedan.png",
    alt: "Generic electric luxury sedan in a dark studio",
    title: "Studio Signal"
  },
  {
    src: "/media/wheel-detail.png",
    alt: "Close-up of a generic performance wheel and fender",
    title: "Material Detail"
  },
  {
    src: "/media/interior-cockpit.png",
    alt: "Generic premium automotive cockpit with ambient lighting",
    title: "Cockpit Glow"
  },
  {
    src: "/media/tunnel-motion.png",
    alt: "Generic sports car silhouette in a tunnel",
    title: "Tunnel Line"
  }
];

export default function GallerySection() {
  return (
    <section id="gallery" className="overflow-hidden py-20 md:py-32">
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
              Gallery
            </p>
            <h2 className="font-display mt-4 max-w-4xl text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
              Moments of performance.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-silver">
            Generated concept photography with no official Porsche media, logos or
            downloaded brand assets.
          </p>
        </motion.div>
      </div>

      <div className="mt-12 overflow-x-auto pb-5 hide-scrollbar" aria-label="Concept image gallery">
        <div className="ml-[max(1rem,calc((100vw_-_1480px)/2))] flex w-max gap-4 pr-4">
          {images.map((image, index) => (
            <motion.figure
              key={image.src}
              className={[
                "group premium-border relative h-[430px] overflow-hidden rounded-lg",
                index % 3 === 0 ? "w-[min(78vw,640px)]" : "w-[min(72vw,460px)]"
              ].join(" ")}
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05, duration: 0.7 }}
            >
              <Image
                src={assetPath(image.src)}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 640px, 78vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <figcaption className="absolute bottom-5 left-5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-platinum">
                {image.title}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
