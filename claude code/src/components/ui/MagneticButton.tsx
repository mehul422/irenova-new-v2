"use client";

import Link from "next/link";
import { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type Variant = "solid" | "outline" | "ghost";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const styles: Record<Variant, string> = {
  solid:
    "bg-accent text-void hover:bg-accent-bright shadow-[var(--glow-accent-soft)] hover:shadow-[var(--glow-accent)]",
  outline:
    "border border-line-bright text-ink hover:border-accent hover:text-accent-bright hover:shadow-[var(--glow-accent-soft)] bg-panel/40",
  ghost: "text-accent hover:text-accent-bright",
};

/**
 * Magnetic CTA: the button leans toward the cursor on springs,
 * scales on press, and glows on hover. Falls back to a plain
 * button under reduced motion.
 */
export default function MagneticButton({
  href,
  onClick,
  children,
  variant = "solid",
  className = "",
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 });

  const onMove = useCallback(
    (e: React.PointerEvent) => {
      if (reduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      x.set(Math.max(-10, Math.min(10, dx * 0.18)));
      y.set(Math.max(-8, Math.min(8, dy * 0.22)));
    },
    [reduced, x, y]
  );

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const base = `relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden px-7 py-3.5 font-mono text-sm font-semibold tracking-[0.18em] uppercase transition-colors duration-300 min-h-[44px] ${styles[variant]} ${className}`;

  const sheen = variant !== "ghost" && <span aria-hidden className="btn-sheen" />;

  const inner = href ? (
    <Link href={href} className={base} aria-label={ariaLabel}>
      {sheen}
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} className={base} aria-label={ariaLabel}>
      {sheen}
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduced ? undefined : { x: sx, y: sy }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className="inline-block"
    >
      {inner}
    </motion.div>
  );
}
