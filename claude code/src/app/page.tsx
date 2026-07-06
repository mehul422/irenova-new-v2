import Hero from "@/components/home/Hero";
import BootSequence from "@/components/home/BootSequence";
import StatsStrip from "@/components/home/StatsStrip";
import ShowcaseSection from "@/components/home/ShowcaseSection";
import Integrations from "@/components/home/Integrations";
import MissionCountdown from "@/components/home/MissionCountdown";
import ModuleCard from "@/components/ui/ModuleCard";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { SHOWCASES, MODULES, ARX_15_RELEASE, ARX_20_TARGET } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <BootSequence />
      <Hero />
      <StatsStrip />

      {SHOWCASES.map((item, i) => (
        <ShowcaseSection key={item.href + item.tag} index={i} {...item}>
          {i === 1 && (
            <div className="grid gap-5 md:grid-cols-3">
              {MODULES.map((m) => (
                <ModuleCard key={m.id} module={m} compact />
              ))}
            </div>
          )}
        </ShowcaseSection>
      ))}

      <Integrations />

      {/* Mission clocks + final CTA */}
      <section
        aria-label="Mission status"
        className="relative overflow-hidden py-28 md:py-36"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(46,232,200,0.08),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-5xl px-5 text-center md:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.5em] text-accent uppercase">
              Mission Status: T-PLUS
            </p>
            <h2 className="title-clamp mt-4 text-4xl text-white glow-text md:text-6xl">
              ARX 1.5 Released
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <MissionCountdown target={ARX_15_RELEASE} className="mt-10" />
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mx-auto mt-20 h-px w-40 bg-gradient-to-r from-transparent via-line-bright to-transparent" />
            <p className="mt-16 font-mono text-xs tracking-[0.5em] text-warn uppercase">
              Mission Status: T-MINUS
            </p>
            <h2 className="title-clamp mt-4 text-3xl text-white md:text-5xl">
              ARX 2.0 Launch Window
            </h2>
          </Reveal>
          <Reveal delay={0.28}>
            <MissionCountdown target={ARX_20_TARGET} className="mt-10" />
          </Reveal>

          <Reveal delay={0.36}>
            <div className="mt-16">
              <MagneticButton href="/contact" variant="solid" className="px-10 py-4">
                [ Contact Mission Control ]
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
