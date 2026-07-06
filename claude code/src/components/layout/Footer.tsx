import Link from "next/link";
import { NAV_LINKS, SITE, INTEGRATIONS } from "@/lib/site";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-abyss/80">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo withMotto />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-dim">
              {SITE.description}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-5 font-mono text-xs tracking-[0.4em] text-ink-faint uppercase">
              Navigation
            </h2>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-sm text-ink-dim transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 font-mono text-xs tracking-[0.4em] text-ink-faint uppercase">
              Integrates With
            </h2>
            <ul className="space-y-3">
              {INTEGRATIONS.map((tool) => (
                <li key={tool} className="font-mono text-sm text-ink-dim">
                  [ {tool} ]
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 md:flex-row md:items-center">
          <p className="font-mono text-xs text-ink-faint">
            © {new Date().getFullYear()} IRENOVA — ALL SYSTEMS NOMINAL
          </p>
          <p className="font-mono text-xs tracking-[0.3em] text-ink-faint uppercase">
            {SITE.version} // EARTH_ORBIT_READY
          </p>
        </div>
      </div>
    </footer>
  );
}
