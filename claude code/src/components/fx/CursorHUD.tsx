"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Aerospace cursor reticle: a cyan dot tracks the pointer directly
 * while a slowly rotating tick-ring follows on a spring, expanding
 * over interactive elements. Native cursor stays visible (a11y).
 * Only mounts for fine pointers without reduced-motion.
 */
export default function CursorHUD() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(true);
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      setHoverInteractive(
        !!t?.closest("a, button, input, textarea, select, [role='button']")
      );
    };
    const onLeave = () => setActive(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  // Nothing renders until the effect confirms fine pointer + motion OK,
  // keeping SSR output and touch devices at literally zero overhead.
  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[900]">
      {/* Instant dot */}
      <motion.div
        style={{ x, y }}
        className="absolute -top-[3px] -left-[3px]"
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-accent shadow-[var(--glow-accent)]" />
      </motion.div>

      {/* Lagging reticle ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute -top-[19px] -left-[19px]"
        animate={{
          opacity: active ? 0.85 : 0,
          scale: hoverInteractive ? 1.55 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <svg
          viewBox="0 0 38 38"
          className="radar-sweep h-[38px] w-[38px]"
          style={{ animationDuration: "14s" }}
        >
          <circle
            cx="19"
            cy="19"
            r="14"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1"
            strokeDasharray="4 7"
            opacity="0.8"
          />
          {[0, 90, 180, 270].map((deg) => (
            <line
              key={deg}
              x1="19"
              y1="1"
              x2="19"
              y2="6"
              stroke="var(--color-accent)"
              strokeWidth="1"
              transform={`rotate(${deg} 19 19)`}
              opacity="0.9"
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
