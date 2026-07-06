"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Random walk helper for live telemetry values. */
function drift(value: number, step: number, min: number, max: number) {
  const next = value + (Math.random() - 0.5) * step;
  return Math.max(min, Math.min(max, next));
}

interface Telemetry {
  apogee: number;
  stability: number;
  gpuLoad: number;
  simRate: number;
  satLock: number;
  lat: number;
  lon: number;
  spark: number[];
  bars: number[];
}

const INITIAL: Telemetry = {
  apogee: 12448,
  stability: 2.37,
  gpuLoad: 71,
  simRate: 14200,
  satLock: 12,
  lat: 34.05,
  lon: 118.24,
  spark: Array.from({ length: 24 }, (_, i) => 30 + Math.sin(i * 0.6) * 14 + i * 0.4),
  bars: [22, 48, 74, 44, 66, 62],
};

const READOUT = ["01010100", "SYS_CHK", "ORBITAL", "101010", "VELOCITY", "MACH_3", "..."];

/** Shared panel chrome so all four HUD stations read as one system. */
function Station({
  title,
  children,
  className = "",
  delay = 0,
  from,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from: "left" | "right";
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, x: from === "left" ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`hud-frame w-64 overflow-hidden p-4 ${className}`}
    >
      <div className="scanline" />
      <p className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-ink">
        <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
        {title}
      </p>
      {children}
    </motion.div>
  );
}

/**
 * Mission-control HUD: four symmetric corner stations around the
 * centered Earth, orbit + scan rings on the shared center axis, and
 * viewfinder brackets framing the deck. Decorative (aria-hidden);
 * condensed below lg.
 */
export default function HudLayer() {
  const reduced = useReducedMotion();
  const [t, setT] = useState<Telemetry>(INITIAL);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setT((p) => ({
        apogee: Math.round(drift(p.apogee, 90, 12100, 12800)),
        stability: drift(p.stability, 0.06, 2.1, 2.6),
        gpuLoad: Math.round(drift(p.gpuLoad, 7, 42, 97)),
        simRate: Math.round(drift(p.simRate, 600, 11000, 18000)),
        satLock: Math.random() > 0.92 ? (p.satLock === 12 ? 11 : 12) : p.satLock,
        lat: drift(p.lat, 0.02, 34.0, 34.1),
        lon: drift(p.lon, 0.02, 118.2, 118.3),
        spark: [...p.spark.slice(1), drift(p.spark[p.spark.length - 1], 10, 12, 60)],
        bars: p.bars.map((b) => Math.round(drift(b, 12, 15, 90))),
      }));
    }, 1100);
    return () => window.clearInterval(id);
  }, [reduced]);

  const sparkPoints = t.spark
    .map((v, i) => `${(i / (t.spark.length - 1)) * 120},${44 - (v / 60) * 40}`)
    .join(" ");

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
      {/* ── Viewfinder corner brackets ─────────────────────── */}
      {(["top-20 left-5", "top-20 right-5", "bottom-6 left-5", "bottom-6 right-5"] as const).map(
        (pos, i) => (
          <div
            key={pos}
            className={`absolute hidden h-6 w-6 border-accent/50 md:block ${pos} ${
              i === 0
                ? "border-t border-l"
                : i === 1
                  ? "border-t border-r"
                  : i === 2
                    ? "border-b border-l"
                    : "border-r border-b"
            }`}
          />
        )
      )}

      {/* ── Center axis: orbit path + satellite + scan pulse ── */}
      {!reduced && (
        <>
          <div className="absolute top-1/2 left-1/2 h-[min(118vw,92vh)] w-[min(118vw,92vh)] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 animate-[sweep_44s_linear_infinite] rounded-full border border-dashed border-accent/15 [transform:rotateX(68deg)]">
              <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 rounded-full bg-accent shadow-[var(--glow-accent)]" />
            </div>
          </div>
          <motion.div
            className="absolute top-1/2 left-1/2 h-[min(70vw,56vh)] w-[min(70vw,56vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/25"
            animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeOut" }}
          />
        </>
      )}

      {/* ── Station TL: flight telemetry ───────────────────── */}
      <Station
        title="LIVE_TELEMETRY"
        from="left"
        delay={0.9}
        className="absolute top-[21%] left-5 hidden lg:block xl:left-12"
      >
        <dl className="space-y-1.5 font-mono text-[11px]">
          <div className="flex justify-between">
            <dt className="text-ink-faint">MODEL</dt>
            <dd className="text-ink">L-CLASS SOLID</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-faint">APOGEE (EST)</dt>
            <dd className="tabular text-accent">{t.apogee.toLocaleString()} FT</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-faint">STABILITY</dt>
            <dd className="tabular text-ink">{t.stability.toFixed(2)} CAL</dd>
          </div>
        </dl>
        <div className="mt-4 flex h-14 items-end gap-1.5">
          {t.bars.map((b, i) => (
            <motion.div
              key={i}
              animate={{ height: `${b}%` }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="flex-1 bg-gradient-to-t from-accent-dim to-accent shadow-[var(--glow-accent-soft)]"
            />
          ))}
        </div>
      </Station>

      {/* ── Station TR: A.R.X compute core ─────────────────── */}
      <Station
        title="A.R.X_CORE"
        from="right"
        delay={1.05}
        className="absolute top-[21%] right-5 hidden lg:block xl:right-12"
      >
        <dl className="space-y-1.5 font-mono text-[11px]">
          <div className="flex justify-between">
            <dt className="text-ink-faint">GPU_LOAD</dt>
            <dd className="tabular text-accent">{t.gpuLoad}%</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-faint">SIM_RATE</dt>
            <dd className="tabular text-ink">{t.simRate.toLocaleString()}/s</dd>
          </div>
        </dl>
        <svg viewBox="0 0 120 44" className="mt-3 h-14 w-full" role="presentation">
          <polyline
            points={sparkPoints}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            strokeLinejoin="round"
            opacity="0.9"
          />
        </svg>
      </Station>

      {/* ── Station BL: system bus readout ─────────────────── */}
      <Station
        title="SYS_BUS"
        from="left"
        delay={1.2}
        className="absolute bottom-[16%] left-5 hidden lg:block xl:left-12"
      >
        <div className="columns-2 font-mono text-[10px] leading-relaxed text-accent/70">
          {READOUT.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p className="text-ink-faint">LINK_OK</p>
        </div>
      </Station>

      {/* ── Station BR: nav + radar ────────────────────────── */}
      <Station
        title="NAV_LOCK"
        from="right"
        delay={1.35}
        className="absolute right-5 bottom-[16%] hidden lg:block xl:right-12"
      >
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 rounded-full border border-accent/50 shadow-[var(--glow-accent-soft)]">
            <div className="absolute inset-2 rounded-full border border-accent/20" />
            <div className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(46,232,200,0.35),transparent_18%)]" />
            <span className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
          </div>
          <div className="font-mono text-[11px] leading-relaxed text-accent">
            <p className="tabular">LAT: {t.lat.toFixed(2)}</p>
            <p className="tabular">LON: {t.lon.toFixed(2)}</p>
            <p className="tabular">SAT: {t.satLock}</p>
          </div>
        </div>
      </Station>

      {/* ── Condensed strip for md screens ─────────────────── */}
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-6 font-mono text-[10px] tracking-[0.2em] text-ink-faint md:flex lg:hidden">
        <span className="tabular">
          APG <span className="text-accent">{t.apogee.toLocaleString()} FT</span>
        </span>
        <span className="tabular">
          STAB <span className="text-accent">{t.stability.toFixed(2)}</span>
        </span>
        <span className="tabular">
          SAT <span className="text-accent">{t.satLock}</span>
        </span>
      </div>
    </div>
  );
}
