import { STATS } from "@/lib/site";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";

export default function StatsStrip() {
  return (
    <section aria-label="Platform impact" className="relative border-y border-line bg-abyss/60">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-5 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-8">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.12} className="py-12 text-center md:py-16">
            <p className="title-clamp text-5xl text-white md:text-6xl">
              <CountUp
                to={stat.value}
                suffix={stat.suffix}
                display={"display" in stat ? (stat.display as string) : undefined}
                className="glow-text"
              />
            </p>
            <p className="mt-4 font-mono text-xs tracking-[0.45em] text-accent uppercase">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
