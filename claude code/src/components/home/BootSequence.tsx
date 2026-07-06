"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { SITE } from "@/lib/site";

const BOOT_LINES = [
  "> IRENOVA FLIGHT SYSTEMS v1.0",
  "> CALIBRATING GRAVITY MODELS ........ OK",
  "> LINKING TELEMETRY BUS ............. OK",
  "> SYNCING ORBITAL ASSETS ............ OK",
  "> ALL SYSTEMS NOMINAL",
] as const;

const LINE_MS = 260;
const HOLD_MS = 650;
const EXIT_MS = 700;

type Phase = "hidden" | "run" | "exit" | "gone";

/**
 * Mission boot overlay — plays once per session on first arrival,
 * then wipes upward to reveal the hero. Click to skip. Never shown
 * under prefers-reduced-motion.
 *
 * Rendered through a portal to <body>: the homepage fragment contains
 * a GSAP-pinned section whose pin-spacer re-parents DOM behind React's
 * back, so mounting siblings there throws insertBefore NotFoundError.
 * Portals append to <body> and never touch that anchor.
 */
export default function BootSequence() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [lineCount, setLineCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("irx-boot")) return;
    setPhase("run");

    const lineTimer = window.setInterval(() => {
      setLineCount((c) => {
        if (c >= BOOT_LINES.length) {
          window.clearInterval(lineTimer);
          return c;
        }
        return c + 1;
      });
    }, LINE_MS);

    const exitTimer = window.setTimeout(() => {
      sessionStorage.setItem("irx-boot", "1");
      setPhase("exit");
    }, BOOT_LINES.length * LINE_MS + HOLD_MS);

    return () => {
      window.clearInterval(lineTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (phase !== "exit") return;
    const id = window.setTimeout(() => setPhase("gone"), EXIT_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  const skip = () => {
    sessionStorage.setItem("irx-boot", "1");
    setPhase("exit");
  };

  if (phase === "hidden" || phase === "gone") return null;

  return createPortal(
    <motion.div
      role="status"
      aria-label="Irenova systems initializing"
      onClick={skip}
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={
        phase === "exit"
          ? { clipPath: "inset(0 0 100% 0)" }
          : { clipPath: "inset(0 0 0% 0)" }
      }
      transition={{ duration: EXIT_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[950] flex cursor-pointer items-center justify-center bg-void"
    >
      <div className="eng-grid absolute inset-0 opacity-40" />
      <div className="relative w-[min(88vw,420px)]">
        <p className="title-clamp text-2xl text-white">
          IRENOVA
          <span className="ml-0.5 inline-block h-[0.55em] w-[0.55em] bg-accent align-baseline" />
        </p>
        <p className="mt-2 font-mono text-[10px] tracking-[0.45em] text-accent">
          {SITE.motto}
        </p>
        <div className="mt-8 min-h-[110px] space-y-1.5">
          {BOOT_LINES.slice(0, lineCount).map((line) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={`font-mono text-[11px] ${
                line.includes("NOMINAL") ? "text-accent" : "text-ink-dim"
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>
        <div className="mt-6 h-px w-full bg-line">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: (BOOT_LINES.length * LINE_MS + HOLD_MS) / 1000,
              ease: "linear",
            }}
            className="h-px origin-left bg-accent shadow-[var(--glow-accent)]"
          />
        </div>
      </div>
    </motion.div>,
    document.body
  );
}
