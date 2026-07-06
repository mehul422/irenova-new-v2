"use client";

import { useRef, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Card that lifts and tilts toward the cursor (max ~5°) with a
 * cursor-following glow. Transform/opacity only — no layout shift.
 */
export default function TiltCard({ children, className = "" }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const srx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20 });

  const glow = useMotionTemplate`radial-gradient(320px circle at ${gx}% ${gy}%, rgba(46,232,200,0.10), transparent 65%)`;

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (reduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      ry.set((px - 0.5) * 8);
      rx.set((0.5 - py) * 8);
      gx.set(px * 100);
      gy.set(py * 100);
    },
    [reduced, rx, ry, gx, gy]
  );

  const onLeave = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={
        reduced
          ? undefined
          : { rotateX: srx, rotateY: sry, transformStyle: "preserve-3d", perspective: 900 }
      }
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
      className={`hud-frame group relative ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}
