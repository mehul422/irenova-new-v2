"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/lib/site";
import MagneticButton from "@/components/ui/MagneticButton";
import SplitText from "@/components/ui/SplitText";
import HudLayer from "./HudLayer";

const EarthCanvas = dynamic(() => import("./EarthCanvas"), { ssr: false });

/** Systems shown on the mission-control wall mid-transition. */
const MC_SYSTEMS = [
  ["PROPULSION_AI", "NOMINAL"],
  ["ARCHITECTURE", "NOMINAL"],
  ["SIM_PIPELINE", "STANDBY"],
  ["TELEMETRY_BUS", "NOMINAL"],
  ["MODE_X_CORE", "T-MINUS"],
] as const;

/**
 * Cinematic hero: deep-space scene with the Earth at exact viewport
 * center, symmetric HUD stations, then a GSAP-pinned camera push
 * through the atmosphere into mission control.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spaceRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const mcRef = useRef<HTMLDivElement>(null);
  const [mcBars, setMcBars] = useState<number[]>([40, 62, 30, 78, 55, 68, 45, 84]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setMcBars((bars) => bars.map((b) => Math.max(15, Math.min(92, b + (Math.random() - 0.5) * 26))));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none", force3D: true },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=170%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Phase 1 — camera pushes toward Earth, interface recedes
      tl.to(spaceRef.current, { scale: 1.6, duration: 0.45 }, 0)
        .to(copyRef.current, { opacity: 0, y: -80, duration: 0.3 }, 0.05)
        .to(hudRef.current, { opacity: 0, scale: 1.06, duration: 0.32 }, 0.1);

      // Phase 2 — through the atmosphere into mission control
      tl.to(spaceRef.current, { scale: 2.5, opacity: 0.3, duration: 0.55 }, 0.45)
        .fromTo(
          mcRef.current,
          { opacity: 0, y: 60, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45 },
          0.55
        )
        .fromTo(
          ".mc-item",
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, stagger: 0.035, duration: 0.28 },
          0.62
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    // Plain wrapper owned by React: GSAP's pin-spacer re-parents the
    // section inside it, keeping sibling insertion anchors stable.
    <div>
    <section
      ref={sectionRef}
      aria-label="Irenova — the platform behind aerospace"
      className="relative h-[100svh] overflow-hidden"
    >
      {/* Deep-space scene — Earth at exact center of the viewport */}
      <div ref={spaceRef} className="absolute inset-0 z-10 will-change-transform">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#0a1a1c_0%,#04080a_68%)]" />
        <EarthCanvas className="absolute inset-0" />
      </div>

      {/* Legibility scrim over the dayside beneath the headline */}
      <div
        aria-hidden
        className="absolute inset-0 z-[15] bg-[radial-gradient(ellipse_55%_38%_at_50%_16%,rgba(4,8,10,0.78),transparent_75%)]"
      />

      <div ref={hudRef} className="absolute inset-0 z-20">
        <HudLayer />
      </div>

      {/* Headline block */}
      <div
        ref={copyRef}
        className="relative z-30 mx-auto flex h-full max-w-7xl flex-col items-center justify-between px-5 pt-32 pb-16 text-center md:px-8 md:pt-36"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 font-mono text-xs tracking-[0.5em] text-accent uppercase"
          >
            {SITE.version}
          </motion.p>
          <SplitText
            as="h1"
            lines={["The Platform", "Behind Aerospace"]}
            accentDot
            delay={0.4}
            className="title-clamp text-[clamp(2.4rem,7.5vw,6.5rem)] text-white [text-shadow:0_4px_60px_rgba(4,8,10,0.9)]"
          />
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-xl text-base text-ink-dim md:text-lg"
          >
            The world&apos;s first <strong className="font-semibold text-ink">Generative Aerospace Engine</strong> for
            rocketry. Slash design cycles by 90% and automate manual simulation.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="/platform" variant="solid">
              Deploy A.R.X
            </MagneticButton>
            <MagneticButton href="/contact" variant="outline">
              Founder Access
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M4 7V5a4 4 0 1 1 8 0v2h1v7H3V7h1Zm2 0h4V5a2 2 0 1 0-4 0v2Z" />
              </svg>
            </MagneticButton>
          </div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
            className="flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.4em] text-ink-faint uppercase"
          >
            Scroll to enter
            <span className="block h-8 w-px bg-gradient-to-b from-accent to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Mission-control layer — resolves in as the camera passes the Earth */}
      <div
        ref={mcRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center opacity-0 motion-reduce:hidden"
      >
        <div className="eng-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto w-full max-w-5xl px-5 md:px-8">
          <p className="mc-item mb-3 text-center font-mono text-xs tracking-[0.5em] text-accent uppercase">
            // ENTERING COMMAND DECK
          </p>
          <h2 className="mc-item title-clamp mb-10 text-center text-4xl text-white glow-text md:text-6xl">
            Mission Control
          </h2>

          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
            <div className="mc-item hud-frame relative overflow-hidden p-5">
              <div className="scanline" />
              <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-ink-faint">
                SIMULATION THROUGHPUT
              </p>
              <div className="flex h-28 items-end gap-2">
                {mcBars.map((b, i) => (
                  <div
                    key={i}
                    style={{ height: `${b}%`, transition: "height 0.9s ease-in-out" }}
                    className="flex-1 bg-gradient-to-t from-accent-dim to-accent opacity-90"
                  />
                ))}
              </div>
            </div>
            <div className="mc-item hud-frame p-5">
              <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-ink-faint">
                SYSTEMS
              </p>
              <ul className="space-y-2.5 font-mono text-[11px]">
                {MC_SYSTEMS.map(([name, status]) => (
                  <li key={name} className="flex items-center justify-between">
                    <span className="text-ink-dim">{name}</span>
                    <span
                      className={`flex items-center gap-2 ${
                        status === "NOMINAL" ? "text-accent" : "text-warn"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          status === "NOMINAL" ? "pulse-dot bg-accent" : "bg-warn"
                        }`}
                      />
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
