import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import SectionTag from "@/components/ui/SectionTag";
import MagneticButton from "@/components/ui/MagneticButton";
import SceneMount from "@/components/three/SceneMount";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company — We Give Gravity a Challenge",
  description:
    "Irenova exists to put serious aerospace engineering tools in the hands of everyone who dares to build. Meet the company behind ARX.",
};

const VALUES = [
  {
    title: "Engineering precision",
    body: "Accuracy within 2% isn't a marketing line — it's the bar every module must clear before it ships.",
  },
  {
    title: "Radical transparency",
    body: "Roadmaps, validation ranges and launch windows are public. We document releases like missions because they are.",
  },
  {
    title: "Velocity with rigor",
    body: "10x iteration speed means nothing if the results can't be trusted. We move fast on top of validated physics.",
  },
  {
    title: "Audacity by default",
    body: "The motto is literal. Gravity is the constraint everyone accepts — we treat it as an engineering challenge.",
  },
] as const;

const AUDIENCES = [
  {
    who: "For engineers",
    line: "Trustworthy numbers, exportable everywhere your workflow already lives.",
  },
  {
    who: "For investors",
    line: "A deep-tech platform attacking the slowest, most expensive phase of aerospace development.",
  },
  {
    who: "For students",
    line: "The tools of a propulsion lab, accessible from a laptop. Learn by flying.",
  },
] as const;

export default function CompanyPage() {
  return (
    <>
      <PageHero
        tag="THE COMPANY"
        titleLines={["We give gravity", "a challenge"]}
        intro="Irenova is a deep-tech company building the intelligence layer for rocketry. We believe the next generation of aerospace won't be limited by tools — only by imagination."
      />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <SceneMount scene="globe" className="mb-6 h-64 w-64 md:h-80 md:w-80" />
            <SectionTag>The Mission</SectionTag>
            <h2 className="title-clamp text-3xl text-white md:text-5xl">
              Aerospace-grade engineering, without the aerospace gatekeeping
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 leading-relaxed text-ink-dim">
              <p>
                {SITE.name} was founded on a simple observation: the hardest part of building
                rockets is rarely the physics — it&apos;s the tooling. Simulation knowledge sits
                locked inside institutions, spread across disconnected software, guarded by
                steep learning curves.
              </p>
              <p>
                ARX, our Generative Aerospace Engine, changes the economics of that work. What
                once demanded a full engineering team and months of manual calculation now
                happens in a single platform, in hours, with validated accuracy.
              </p>
              <p className="font-mono text-sm text-accent">{SITE.motto}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-abyss/50">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <Reveal>
            <SectionTag>Operating Principles</SectionTag>
            <h2 className="title-clamp max-w-xl text-3xl text-white md:text-5xl">
              How we build
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={Math.min(i * 0.07, 0.21)}>
                <TiltCard className="h-full p-8">
                  <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-xl font-bold text-white">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dim">{v.body}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-6 md:grid-cols-3">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.who} delay={Math.min(i * 0.08, 0.16)}>
              <div className="border-l-2 border-accent pl-6">
                <h3 className="font-mono text-sm tracking-[0.25em] text-accent uppercase">
                  {a.who}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-dim">{a.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-20 text-center">
            <MagneticButton href="/contact" variant="solid">
              Join the Mission
            </MagneticButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
