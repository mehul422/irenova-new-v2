import TiltCard from "@/components/ui/TiltCard";
import type { Module } from "@/lib/site";

const STATUS_STYLE: Record<Module["statusLevel"], string> = {
  live: "text-accent",
  partial: "text-accent-bright",
  soon: "text-warn",
};

const ICONS: Record<string, React.ReactNode> = {
  A: (
    <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-accent stroke-[1.5]" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
    </svg>
  ),
  R: (
    <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-accent stroke-[1.5]" fill="none" aria-hidden>
      <path d="M3 14c3-6 6 2 9-4s6 2 9-4" strokeLinecap="round" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-accent stroke-[1.5]" fill="none" aria-hidden>
      <rect x="4" y="4" width="16" height="16" />
      <path d="M4 4l16 16M8 4v4M4 8h4" />
    </svg>
  ),
};

export default function ModuleCard({ module, compact = false }: { module: Module; compact?: boolean }) {
  return (
    <TiltCard className="h-full p-7">
      <div className="mb-6 flex h-11 w-11 items-center justify-center border border-line-bright bg-panel">
        {ICONS[module.code]}
      </div>
      <h3 className="text-lg font-bold text-white">
        Module {module.code} — {module.name}
      </h3>
      <p className="mt-3 font-mono text-[13px] leading-relaxed text-ink-dim">
        {compact ? module.short : module.description}
      </p>
      <p className={`mt-5 font-mono text-xs ${STATUS_STYLE[module.statusLevel]}`}>
        Status: {module.status}
      </p>
    </TiltCard>
  );
}
