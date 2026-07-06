"use client";

import { useEffect, useState } from "react";

interface MissionCountdownProps {
  /** Target date. Future = T-MINUS countdown, past = T-PLUS count-up. */
  target: Date | string;
  className?: string;
}

interface Parts {
  wks: number;
  days: number;
  hrs: number;
  min: number;
  sec: number;
}

function split(ms: number): Parts {
  const total = Math.max(0, Math.floor(Math.abs(ms) / 1000));
  const wks = Math.floor(total / 604800);
  const days = Math.floor((total % 604800) / 86400);
  const hrs = Math.floor((total % 86400) / 3600);
  const min = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  return { wks, days, hrs, min, sec };
}

const LABELS: (keyof Parts)[] = ["wks", "days", "hrs", "min", "sec"];

/** Mission clock in the T-minus / T-plus idiom, ticking every second. */
export default function MissionCountdown({ target, className = "" }: MissionCountdownProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const targetMs = typeof target === "string" ? new Date(target).getTime() : target.getTime();
  const parts = now === null ? null : split(targetMs - now);

  return (
    <div role="timer" className={`flex flex-wrap justify-center gap-3 md:gap-4 ${className}`}>
      {LABELS.map((key) => (
        <div
          key={key}
          className="hud-frame w-[74px] px-2 py-4 text-center shadow-[var(--glow-accent-soft)] md:w-[88px]"
        >
          <p className="tabular font-mono text-2xl font-bold text-white glow-text md:text-3xl">
            {parts ? String(parts[key]).padStart(2, "0") : "--"}
          </p>
          <p className="mt-1.5 font-mono text-[10px] tracking-[0.3em] text-accent uppercase">
            {key}
          </p>
        </div>
      ))}
    </div>
  );
}
