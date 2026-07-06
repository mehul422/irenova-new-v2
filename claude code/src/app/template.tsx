"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Route transition: a top-down clip-wipe + fade on every navigation.
 * Deliberately transform-free (clip-path + opacity only) so GSAP
 * pinning and fixed elements inside pages are never trapped by a
 * transformed ancestor. The inline styles are cleared once the
 * entrance finishes, removing the clip-path containing block.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: "inset(0 0 14% 0)" }}
      animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => {
        if (ref.current) {
          ref.current.style.clipPath = "";
          ref.current.style.opacity = "";
        }
      }}
    >
      {children}
    </motion.div>
  );
}
