import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import MissionCountdown from "@/components/home/MissionCountdown";
import MagneticButton from "@/components/ui/MagneticButton";
import SceneMount from "@/components/three/SceneMount";
import { RELEASE_NOTES, ARX_15_RELEASE, ARX_20_TARGET } from "@/lib/site";

export const metadata: Metadata = {
  title: "Updates — Mission Log",
  description:
    "Irenova release notes and mission log: ARX 1.5 validation report, ARX 2.0 launch window, payments and verification updates.",
};

export default function UpdatesPage() {
  return (
    <>
      <PageHero
        tag="MISSION LOG"
        titleLines={["Release", "Updates"]}
        intro="Every release documented like a mission — full transparency from T-minus to T-plus."
      />

      {/* Downlink satellite — the page's signature centerpiece */}
      <section aria-label="Telemetry downlink" className="relative border-b border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 py-14 md:px-8">
          <SceneMount scene="satellite" className="h-64 w-full max-w-xl md:h-80" />
          <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.35em] text-ink-faint uppercase">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            TELEMETRY DOWNLINK ACTIVE // IRX-SAT 01
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-5 py-24 md:px-8 md:py-32">
        {RELEASE_NOTES.map((note, i) => {
          const tplus = note.status === "T-PLUS";
          return (
            <Reveal key={note.tag} delay={Math.min(i * 0.08, 0.2)}>
              <article
                className={`hud-frame relative overflow-hidden p-7 md:p-10 ${
                  tplus ? "" : "border-warn/30"
                }`}
              >
                <div className="scanline" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p
                    className={`font-mono text-xs tracking-[0.35em] uppercase ${
                      tplus ? "text-accent" : "text-warn"
                    }`}
                  >
                    {note.tag}
                  </p>
                  <p
                    className={`border px-3 py-1 font-mono text-[10px] tracking-[0.25em] ${
                      tplus ? "border-accent/50 text-accent" : "border-warn/50 text-warn"
                    }`}
                  >
                    MISSION STATUS: {note.status}
                  </p>
                </div>
                <h2 className="mt-6 text-2xl font-bold text-white md:text-3xl">{note.title}</h2>
                <div className="mt-6 space-y-5 border-l-2 border-line-bright pl-6">
                  {note.body.map((p) => (
                    <p key={p.slice(0, 32)} className="font-mono text-sm leading-relaxed text-ink-dim">
                      {p}
                    </p>
                  ))}
                </div>
                <div className="mt-10 border-t border-line pt-8">
                  <p
                    className={`mb-6 text-center font-mono text-xs tracking-[0.4em] uppercase ${
                      tplus ? "text-accent" : "text-warn"
                    }`}
                  >
                    {tplus ? "Time since release" : "Time to launch window"}
                  </p>
                  <MissionCountdown target={tplus ? ARX_15_RELEASE : ARX_20_TARGET} />
                </div>
              </article>
            </Reveal>
          );
        })}

        <Reveal>
          <div className="pt-8 text-center">
            <MagneticButton href="/roadmap" variant="outline">
              View the Full Roadmap
            </MagneticButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
