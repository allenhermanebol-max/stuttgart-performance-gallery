"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type MagneticButtonProps = HTMLMotionProps<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variantStyles = {
  primary:
    "border-gold/60 bg-gold text-black shadow-glow hover:bg-[#d8aa63] focus-visible:ring-gold",
  secondary:
    "border-white/20 bg-white/[0.08] text-platinum hover:border-gold/60 hover:bg-white/[0.12] focus-visible:ring-platinum",
  ghost:
    "border-white/10 bg-transparent text-silver hover:border-gold/50 hover:text-platinum focus-visible:ring-gold"
};

export default function MagneticButton({
  children,
  variant = "primary",
  className,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.35 });

  return (
    <motion.a
      {...props}
      className={[
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        variantStyles[variant],
        className ?? ""
      ].join(" ")}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - bounds.left - bounds.width / 2) * 0.22);
        y.set((event.clientY - bounds.top - bounds.height / 2) * 0.22);
        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        x.set(0);
        y.set(0);
        onMouseLeave?.(event);
      }}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="h-px w-8 bg-current transition duration-300 group-hover:w-11"
      />
    </motion.a>
  );
}
