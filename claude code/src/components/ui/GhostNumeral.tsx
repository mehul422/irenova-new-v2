"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface GhostNumeralProps {
  n: number;
  alignRight: boolean;
}

/**
 * Giant background index numeral that drifts on scroll — a slow
 * parallax layer that separates each homepage frame.
 */
export default function GhostNumeral({ n, alignRight }: GhostNumeralProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);

  return (
    <motion.span
      ref={ref}
      aria-hidden
      style={reduced ? undefined : { y }}
      className={`title-clamp pointer-events-none absolute top-1/2 -translate-y-1/2 text-[38vh] leading-none text-white/[0.025] select-none ${
        alignRight ? "-left-10" : "-right-10"
      }`}
    >
      {String(n).padStart(2, "0")}
    </motion.span>
  );
}
