import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionTag from "@/components/ui/SectionTag";
import EngineShowcase from "@/components/platform/EngineShowcase";
import { SITE, STATS, INTEGRATIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform — ARX Generative Aerospace Engine",
  description:
    "ARX is the world's first Generative Aerospace Engine: AI-driven motor optimization, guided rocket architecture and real-time simulation in one platform.",
};

const PIPELINE = [
  {
    step: "01",
    title: "Define the mission",
    body: "Set your constraints — target apogee, vehicle class, propulsion family. ARX treats them as engineering contracts, not suggestions.",
  },
  {
    step: "02",
    title: "Generate the vehicle",
    body: "The generative engine composes motors, airframes and recovery systems into complete, simulation-ready architectures in seconds.",
  },
  {
    step: "03",
    title: "Validate at scale",
    body: "Every candidate is stress-tested across thousands of simulated flights before a single component is committed to hardware.",
  },
  {
    step: "04",
    title: "Export and fly",
    body: "Hand off to OpenRocket, OpenMotor, RasAero, MATLAB or Python — or straight to the launch rail.",
  },
] as const;

export default function PlatformPage() {
  return (
    <>
      <PageHero
        tag={SITE.version}
        titleLines={["The Generative", "Aerospace Engine"]}
        intro="ARX collapses the distance between an idea and a flight-ready rocket. Design cycles that took months now take hours — with accuracy you can defend in a design review."
      />

      <EngineShowcase />

      {/* Pipeline */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionTag>How ARX Works</SectionTag>
          <h2 className="title-clamp max-w-2xl text-3xl text-white md:text-5xl">
            From constraint to flight in four moves
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PIPELINE.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.08}>
              <TiltCard className="h-full p-7">
                <p className="font-mono text-sm text-accent">{item.step}</p>
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">{item.body}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why it matters */}
      <section className="border-y border-line bg-abyss/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <Reveal>
            <SectionTag>Why It Matters</SectionTag>
            <h2 className="title-clamp text-3xl text-white md:text-5xl">
              Manual simulation is the bottleneck. We removed it.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-ink-dim">
              <p className="leading-relaxed">
                Rocketry still runs on spreadsheets, disconnected tools and institutional
                knowledge locked inside a handful of engineers. Every design iteration means
                hours of manual calculation and re-entry across incompatible formats.
              </p>
              <p className="leading-relaxed">
                ARX unifies motor optimization, vehicle architecture and flight simulation into
                one intelligence. The result: {" "}
                <strong className="text-ink">
                  {STATS[0].value}% less manual calculation, {STATS[1].value}x iteration speed,
                  and zero guesswork
                </strong>{" "}
                between what you design and what actually flies.
              </p>
              <p className="font-mono text-sm text-accent">
                Compatible with: {INTEGRATIONS.join(" · ")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 py-24 text-center md:px-8 md:py-32">
        <Reveal>
          <h2 className="title-clamp text-3xl text-white md:text-5xl">
            Ready to give gravity a challenge?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-ink-dim">
            ARX 1.5 is validated and live. Start designing, simulating and testing today.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="/contact" variant="solid">
              Deploy A.R.X
            </MagneticButton>
            <MagneticButton href="/modules" variant="outline">
              Explore the Modules
            </MagneticButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
