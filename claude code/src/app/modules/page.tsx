import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionTag from "@/components/ui/SectionTag";
import MagneticButton from "@/components/ui/MagneticButton";
import SceneMount from "@/components/three/SceneMount";
import { MODULES, MODE_X } from "@/lib/site";

export const metadata: Metadata = {
  title: "Modules — A, R, X and Mode X",
  description:
    "Module A: intelligent motor optimization. Module R: guided rocket architecture. Module X: real-time simulation. Mode X unifies all three into one workflow.",
};

const STATUS_STYLE = {
  live: "border-accent/50 text-accent",
  partial: "border-accent/40 text-accent-bright",
  soon: "border-warn/50 text-warn",
} as const;

export default function ModulesPage() {
  return (
    <>
      <PageHero
        tag="MODULES A / R / X"
        titleLines={["Three modules.", "Zero guesswork"]}
        intro="Each ARX module is a complete engineering instrument on its own. Together, they form a single generative intelligence that carries a rocket from concept to flight."
      />

      {MODULES.map((m, i) => (
        <section
          key={m.id}
          id={m.id}
          className={`scroll-mt-28 border-b border-line ${i % 2 === 1 ? "bg-abyss/40" : ""}`}
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:gap-16 md:px-8 md:py-28">
            <Reveal>
              <p className="title-clamp text-7xl text-white/10 md:text-9xl">{m.code}</p>
              <h2 className="title-clamp mt-4 text-2xl text-white md:text-4xl">
                Module {m.code}
                <span className="mt-2 block text-lg text-accent md:text-2xl">{m.name}</span>
              </h2>
              <p
                className={`mt-6 inline-block border px-4 py-2 font-mono text-xs ${STATUS_STYLE[m.statusLevel]}`}
              >
                STATUS: {m.status.toUpperCase()}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-ink">{m.description}</p>
              <ul className="mt-8 space-y-4">
                {m.details.map((d) => (
                  <li key={d} className="flex gap-4 text-sm leading-relaxed text-ink-dim">
                    <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Mode X */}
      <section id="mode-x" className="relative scroll-mt-28 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(46,232,200,0.09),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-5xl px-5 py-28 text-center md:px-8 md:py-36">
          <Reveal>
            <SceneMount scene="core" className="mx-auto -mt-8 mb-4 h-64 w-64 md:h-80 md:w-80" />
            <div className="flex justify-center">
              <SectionTag>UNIFIED ROCKET INTELLIGENCE</SectionTag>
            </div>
            <h2 className="title-clamp text-4xl text-white glow-text md:text-6xl">Mode X</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-ink-dim">
              {MODE_X.description}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4">
              {["3 INPUTS", "10,000+ SIMS", "1 ROCKET"].map((label) => (
                <div key={label} className="hud-frame py-5 font-mono text-xs text-accent md:text-sm">
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-12">
              <MagneticButton href="/roadmap" variant="outline">
                Arriving in ARX 2.0
                <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-[1.5]">
                  <path d="M3 10h13M11 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
