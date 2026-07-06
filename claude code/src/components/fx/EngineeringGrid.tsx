"use client";

import { useEffect } from "react";

/**
 * Full-viewport engineering grid that subtly brightens around the cursor.
 * Pointer position is written to CSS vars on rAF — no React re-renders.
 */
export default function EngineeringGrid() {
  useEffect(() => {
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          document.documentElement.style.setProperty("--mx", `${x}px`);
          document.documentElement.style.setProperty("--my", `${y}px`);
          raf = 0;
        });
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="eng-grid eng-grid-reactive pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}
