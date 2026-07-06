import { INTEGRATIONS } from "@/lib/site";

/** Infinite marquee of integration targets. Duplicated track = seamless loop. */
export default function Integrations() {
  const row = [...INTEGRATIONS, ...INTEGRATIONS, ...INTEGRATIONS];
  return (
    <section aria-label="Integrations" className="border-y border-line bg-abyss/40 py-10">
      <p className="mb-8 text-center font-mono text-xs tracking-[0.5em] text-ink-faint uppercase">
        Integrates With
      </p>
      <div className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-void to-transparent" />
        <div aria-hidden className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-void to-transparent" />
        <div className="marquee-track flex w-max gap-16 px-8">
          {[...row, ...row].map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              aria-hidden={i >= row.length}
              className="font-mono text-lg tracking-[0.2em] whitespace-nowrap text-ink-dim transition-colors duration-300 hover:text-accent"
            >
              [ {tool.toUpperCase()} ]
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
