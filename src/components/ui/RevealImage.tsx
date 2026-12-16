"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image, { type ImageProps } from "next/image";

/** Image uncovered from the bottom edge, with a slow zoom on hover. */
export function RevealImage({ className = "", alt, ...props }: ImageProps) {
  const reduce = useReducedMotion();
  // The outer element is observed: a fully clipped element never counts as "in view".
  return (
    <motion.div className={`group overflow-hidden ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div data-reveal className="h-full" variants={{ hidden: { clipPath: reduce ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }, shown: { clipPath: "inset(0% 0 0 0)" } }} transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}>
        <Image {...props} alt={alt} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />
      </motion.div>
    </motion.div>
  );
}
