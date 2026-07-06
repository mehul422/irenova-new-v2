import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import MissionCountdown from "@/components/home/MissionCountdown";
import OrbitalMap from "@/components/fx/OrbitalMap";
import { ROADMAP, ARX_20_TARGET } from "@/lib/site";

export const metadata: Metadata = {
  title: "Roadmap — Mission Trajectory",
  description:
    "Irenova's trajectory: ARX 1.0 foundation, ARX 1.5 validated accuracy, ARX 2.0 unification with Mode X, and beyond.",
};

const STATUS_META = {
  released: { label: "RELEASED", cls: "border-accent/60 text-accent" },
  "in-progress": { label: "IN PROGRESS", cls: "border-warn/60 text-warn" },
  planned: { label: "PLANNED", cls: "border-line-bright text-ink-faint" },
} as const;

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        tag="TRAJECTORY"
        titleLines={["Mission", "Roadmap"]}
        intro="Built in the open, shipping on schedule. Every milestone below is a commitment — from validated accuracy today to a full generative flight stack."
      />

      <section className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        {/* Orbital mechanics — the page's signature backdrop */}
        <OrbitalMap className="absolute top-24 -right-16 hidden h-[560px] w-[560px] lg:block" />

        <ol className="relative max-w-3xl space-y-16 border-l border-line pl-8 md:pl-12">
          {ROADMAP.map((item, i) => {
            const meta = STATUS_META[item.status];
            return (
              <li key={item.version} className="relative">
                <span
                  aria-hidden
                  className={`absolute top-1 -left-[37px] h-3.5 w-3.5 border md:-left-[55px] ${
                    item.status === "released"
                      ? "border-accent bg-accent shadow-[var(--glow-accent)]"
                      : item.status === "in-progress"
                        ? "pulse-dot border-warn bg-warn/40"
                        : "border-line-bright bg-void"
                  }`}
                />
                <Reveal delay={Math.min(i * 0.06, 0.2)}>
                  <div className="flex flex-wrap items-center gap-4">
                    <h2 className="title-clamp text-2xl text-white md:text-4xl">{item.version}</h2>
                    <span className={`border px-3 py-1 font-mono text-[10px] tracking-[0.25em] ${meta.cls}`}>
                      {meta.label}
                    </span>
                    <span className="font-mono text-xs text-ink-faint">{item.date}</span>
                  </div>
                  <p className="mt-3 text-lg text-ink">{item.title}</p>
                  <ul className="mt-5 space-y-3">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-4 text-sm leading-relaxed text-ink-dim">
                        <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent/70" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-line bg-abyss/50 py-24 text-center md:py-28">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.5em] text-warn uppercase">
            Next Launch Window: ARX 2.0
          </p>
          <MissionCountdown target={ARX_20_TARGET} className="mt-10" />
        </Reveal>
      </section>
    </>
  );
}
