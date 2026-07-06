"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ENGINE_STATS } from "@/lib/site";
import SectionTag from "@/components/ui/SectionTag";

const EngineScene = dynamic(() => import("@/components/three/EngineScene"), { ssr: false });

const ORBIT_SECONDS = 150;

/**
 * The /platform centerpiece: a PBR full-flow engine at dead center,
 * ringed by holographic telemetry bubbles that orbit slowly (text
 * counter-rotates to stay upright), connected to the core by animated
 * dashed spokes. Bubbles occupy fixed alternating-radius slots so they
 * can never overlap each other or the engine; hover expands a detail
 * line. Below lg the ring becomes a tidy grid under the engine.
 */
export default function EngineShowcase() {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);

  const slots = ENGINE_STATS.map((stat, i) => {
    const angle = (i / ENGINE_STATS.length) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? 46 : 36.5; // % of container half — alternating rings
    return {
      stat,
      x: 50 + Math.cos(angle) * radius,
      y: 50 + Math.sin(angle) * radius,
      innerX: 50 + Math.cos(angle) * 17,
      innerY: 50 + Math.sin(angle) * 17,
    };
  });

  return (
    <section
      aria-label="Raptor-class engine telemetry"
      className="relative overflow-hidden border-b border-line py-20 md:py-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(46,232,200,0.06),transparent_62%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center">
          <div className="flex justify-center">
            <SectionTag>ENGINE CORE // LIVE MODEL</SectionTag>
          </div>
          <h2 className="title-clamp text-3xl text-white md:text-5xl">
            Full-flow staged combustion
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-ink-dim md:text-base">
            A Raptor-class simulation target rendered live — every figure below is the kind of
            output ARX validates in seconds.
          </p>
        </div>

        {/* ── Orbital stage ── */}
        <div className="relative mx-auto mt-10 aspect-square w-[min(92vw,760px)]">
          {/* Engine — nothing is ever placed over it */}
          <EngineScene className="absolute inset-[13%]" />

          {/* Orbiting bubble ring (desktop) */}
          <motion.div
            aria-hidden={false}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: ORBIT_SECONDS, ease: "linear", repeat: Infinity }}
            className="absolute inset-0 hidden lg:block"
          >
            {/* Connector spokes */}
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              {slots.map((s, i) => (
                <line
                  key={i}
                  x1={s.innerX}
                  y1={s.innerY}
                  x2={s.x}
                  y2={s.y}
                  stroke="var(--color-accent)"
                  strokeWidth="0.35"
                  strokeDasharray="1.4 2.2"
                  vectorEffect="non-scaling-stroke"
                  className="dash-line"
                  opacity={hovered === i ? 0.7 : 0.28}
                />
              ))}
              {slots.map((s, i) => (
                <circle
                  key={`n-${i}`}
                  cx={s.innerX}
                  cy={s.innerY}
                  r="0.55"
                  fill="var(--color-accent)"
                  opacity={hovered === i ? 1 : 0.5}
                />
              ))}
            </svg>

            {slots.map((s, i) => (
              <div
                key={s.stat.label}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                {/* Counter-rotation keeps text upright while the ring orbits */}
                <motion.div
                  animate={reduced ? undefined : { rotate: -360 }}
                  transition={{ duration: ORBIT_SECONDS, ease: "linear", repeat: Infinity }}
                >
                  <motion.div
                    animate={reduced ? undefined : { y: [0, -5, 0] }}
                    transition={{
                      duration: 3.6 + (i % 4) * 0.7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    onPointerEnter={() => setHovered(i)}
                    onPointerLeave={() => setHovered(null)}
                    whileHover={{ scale: 1.12 }}
                    className="pointer-events-auto w-40 cursor-default border border-accent/35 bg-panel/70 px-3.5 py-2.5 backdrop-blur-md transition-shadow duration-300 hover:border-accent/70 hover:shadow-[var(--glow-accent-soft)]"
                  >
                    <p className="font-mono text-[9px] tracking-[0.22em] text-ink-faint">
                      {s.stat.label}
                    </p>
                    <p className="tabular mt-0.5 font-mono text-sm font-semibold text-accent">
                      {s.stat.value}
                    </p>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                        hovered === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden font-mono text-[9px] leading-relaxed text-ink-dim">
                        {s.stat.detail}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Compact grid for < lg */}
        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-3 lg:hidden">
          {ENGINE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="border border-accent/30 bg-panel/70 px-3.5 py-2.5 backdrop-blur-md"
            >
              <p className="font-mono text-[9px] tracking-[0.22em] text-ink-faint">{stat.label}</p>
              <p className="tabular mt-0.5 font-mono text-sm font-semibold text-accent">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center font-mono text-[10px] tracking-[0.35em] text-ink-faint uppercase">
          RAPTOR-CLASS SIMULATION TARGET // RENDERED IN-BROWSER
        </p>
      </div>
    </section>
  );
}
