"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Group } from "three";

function CarSilhouette() {
  const group = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) {
      return;
    }

    const time = clock.getElapsedTime();
    group.current.rotation.y = Math.sin(time * 0.45) * 0.09;
    group.current.position.y = Math.sin(time * 1.2) * 0.035;
  });

  return (
    <group ref={group} rotation={[0.03, -0.34, 0]} position={[0, -0.35, 0]}>
      <mesh castShadow position={[0, 0.08, 0]} scale={[3.25, 0.36, 1.18]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#08090a" metalness={0.74} roughness={0.24} />
      </mesh>
      <mesh castShadow position={[-0.26, 0.43, 0]} scale={[1.82, 0.46, 0.92]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#111317" metalness={0.62} roughness={0.2} />
      </mesh>
      <mesh position={[0.66, 0.38, 0.47]} rotation={[0.04, 0.08, 0]} scale={[1.12, 0.05, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f8efe1" emissive="#c79b55" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[-1.33, 0.26, 0.49]} rotation={[0.02, -0.1, 0]} scale={[0.74, 0.045, 0.04]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff2b24" emissive="#9c1711" emissiveIntensity={2.1} />
      </mesh>
      {[-1.12, 1.08].map((x) =>
        [-0.53, 0.53].map((z) => (
          <group key={`${x}-${z}`} position={[x, -0.28, z]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.28, 0.055, 16, 48]} />
              <meshStandardMaterial color="#050505" metalness={0.78} roughness={0.18} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.17, 0.018, 12, 36]} />
              <meshStandardMaterial color="#c8c4bb" metalness={0.92} roughness={0.16} />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}

export default function AnimatedCar() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const lightOpacity = useTransform(scrollYProgress, [0.1, 0.48, 0.92], [0.2, 1, 0.35]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-20 md:py-32">
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[0.42fr_0.58fr]">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Motion study
            </p>
            <h2 className="font-display mt-5 max-w-xl text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
              Light, silhouette, acceleration.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-silver">
              A generic 3D performance coupe glides through a virtual studio. The
              movement is intentionally abstract: inspired by speed, never copied from
              a real production model.
            </p>
          </motion.div>

          <motion.div
            className="premium-border relative min-h-[420px] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_50%_20%,rgba(199,155,85,0.22),transparent_42%),#060607]"
            style={{ x }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute left-10 right-10 top-1/2 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
              style={{ opacity: lightOpacity }}
            />
            <Canvas
              camera={{ position: [0, 1.05, 5.2], fov: 38 }}
              dpr={[1, 1.6]}
              className="absolute inset-0 opacity-55"
            >
              <ambientLight intensity={0.45} />
              <pointLight position={[3, 2, 2]} color="#e7d7bd" intensity={4.6} />
              <pointLight position={[-3, 1, 1.8]} color="#9e1d19" intensity={1.5} />
              <CarSilhouette />
            </Canvas>
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center px-8"
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <svg
                viewBox="0 0 920 360"
                role="img"
                className="w-full max-w-[920px] drop-shadow-[0_24px_54px_rgba(0,0,0,0.72)]"
              >
                <defs>
                  <linearGradient id="car-metal" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#111318" />
                    <stop offset="42%" stopColor="#32363d" />
                    <stop offset="64%" stopColor="#f0e4d2" />
                    <stop offset="100%" stopColor="#07080a" />
                  </linearGradient>
                  <linearGradient id="car-glass" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#d9edf9" stopOpacity="0.62" />
                    <stop offset="100%" stopColor="#0a0d13" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="soft-glow" x="-20%" y="-60%" width="140%" height="220%">
                    <feGaussianBlur stdDeviation="7" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M77 221 C133 183 205 162 312 154 C374 91 454 69 548 88 C602 100 642 130 688 165 C758 171 816 186 861 213 C875 222 870 250 852 253 L766 267 C739 309 688 319 648 291 L266 291 C229 318 175 308 151 267 L91 257 C65 253 58 235 77 221 Z"
                  fill="url(#car-metal)"
                  opacity="0.93"
                />
                <path
                  d="M328 153 C376 103 449 85 527 99 C574 107 608 132 647 165 L305 165 C311 161 318 157 328 153 Z"
                  fill="url(#car-glass)"
                  opacity="0.86"
                />
                <path
                  d="M89 221 C206 180 357 170 669 174 C753 178 817 194 861 214"
                  fill="none"
                  stroke="#f2eadc"
                  strokeLinecap="round"
                  strokeWidth="5"
                  opacity="0.76"
                />
                <path
                  d="M701 205 C752 207 801 214 844 226"
                  fill="none"
                  filter="url(#soft-glow)"
                  stroke="#ff3128"
                  strokeLinecap="round"
                  strokeWidth="7"
                  opacity="0.9"
                />
                <path
                  d="M95 226 C139 214 182 207 226 204"
                  fill="none"
                  filter="url(#soft-glow)"
                  stroke="#f7e9cf"
                  strokeLinecap="round"
                  strokeWidth="6"
                  opacity="0.88"
                />
                {[238, 690].map((cx) => (
                  <g key={cx}>
                    <circle cx={cx} cy="267" r="55" fill="#050505" stroke="#3c3f46" strokeWidth="10" />
                    <circle cx={cx} cy="267" r="29" fill="none" stroke="#d9d5ca" strokeWidth="5" opacity="0.84" />
                    <circle cx={cx} cy="267" r="9" fill="#c79b55" opacity="0.72" />
                  </g>
                ))}
                <path
                  d="M160 305 H769"
                  stroke="#f5e8ce"
                  strokeLinecap="round"
                  strokeWidth="2"
                  opacity="0.26"
                />
              </svg>
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
