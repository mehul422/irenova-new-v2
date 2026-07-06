# IRENOVA — The Platform Behind Aerospace

Production website for Irenova: a cinematic, mission-control-grade web experience for the
ARX Generative Aerospace Engine.

## Stack

- **Next.js 15** (App Router, fully static output) + **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css` via `@theme`)
- **Framer Motion** — micro-interactions, word-level text reveals, HUD animation, cursor reticle, route transitions
- **GSAP + ScrollTrigger** — pinned hero scroll cinema (Earth → Mission Control)
- **three.js** — every page has a signature WebGL centerpiece, all dynamically imported:
  - `/` — photoreal Earth (day/night shader, aurora, ocean glint) + starfield + nebulae
  - `/platform` — procedural PBR full-flow engine with orbiting holographic telemetry
  - `/modules` — Mode X intelligence core (wireframe shell, gyro rings, electron swarm)
  - `/updates` — tumbling telemetry satellite; `/company` — constellation globe
  - `/roadmap` & `/contact` — SVG/CSS orbital map and comms array backdrops

## Run

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build (all routes static)
npm start
```

## Structure

```
src/
  app/                 # routes: / platform modules roadmap updates company contact
    globals.css        # design tokens + HUD/grid/scanline/ambient utilities
    template.tsx       # clip-wipe route transitions
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
  components/
    layout/            # Navbar, Footer
    home/              # Hero, EarthCanvas (space scene), HudLayer, BootSequence…
    three/             # useThreeScene hook + EngineScene/CoreScene/SatelliteScene/GlobeScene
    platform/          # EngineShowcase (engine + holographic telemetry ring)
    fx/                # EngineeringGrid, ParticleField, CursorHUD, OrbitalMap, CommsArray
    ui/                # MagneticButton, TiltCard, SplitText, CountUp, Reveal, Logo…
    contact/           # ContactForm (inline validation, a11y errors)
  lib/site.ts          # ALL content: copy, modules, roadmap, release notes, dates, engine stats
design-system/MASTER.md  # design tokens + rules (source of truth for future work)
public/textures/       # Earth day/night/clouds maps
```

## Editing content

Everything editorial lives in [`src/lib/site.ts`](src/lib/site.ts):

- **Release dates / countdowns** — `ARX_15_RELEASE`, `ARX_20_TARGET`
- **Modules, roadmap, release notes, homepage sections** — typed arrays
- **Engine telemetry bubbles** — `ENGINE_STATS` (label / value / hover detail)

## Performance & accessibility notes

- Every WebGL scene shares one lifecycle hook (`useThreeScene`): DPR clamp, off-screen
  pause, tab-hidden pause, reduced-motion single-frame render, guaranteed disposal.
- All animation is transform/opacity; scene chunks load per-page via dynamic import.
- Semantic landmarks, skip link, labeled form fields with `role="alert"` errors,
  44px+ touch targets, visible focus rings, WCAG AA contrast on all text tokens.

## Brand lock

The wordmark (`IRENOVA` + cyan block), motto, and their typography are contractual brand
elements — see `design-system/MASTER.md` before touching anything in `Logo.tsx`.
