# Irenova Design System — MASTER

Global source of truth for the Irenova web presence. Page-specific overrides live in
`design-system/pages/` (none currently — all pages follow Master).

## Brand (LOCKED — never modify)

| Element | Spec |
|---|---|
| Wordmark | `IRENOVA` in Archivo Black (heavy grotesque), white, followed by a cyan block (`#2ee8c8`) sized `0.55em`, baseline-aligned |
| Motto | `WE GIVE GRAVITY A CHALLENGE` — JetBrains Mono, uppercase, `letter-spacing: 0.45em`, cyan |
| Voice | Mission-control idiom: T-PLUS / T-MINUS, NOMINAL, telemetry, callsigns |

## Color Tokens (`@theme` in `src/app/globals.css`)

| Token | Value | Role |
|---|---|---|
| `--color-void` | `#04080a` | Page background |
| `--color-abyss` | `#060d0e` | Alternate section background |
| `--color-panel` | `#081113` | Panel / card surface |
| `--color-line` | `#122a2b` | Hairline borders |
| `--color-line-bright` | `#1d4a48` | Emphasized borders |
| `--color-accent` | `#2ee8c8` | Primary cyan — CTAs, telemetry, glow |
| `--color-accent-bright` | `#8bfce6` | Hover / highlight cyan |
| `--color-accent-dim` | `#17907c` | Gradient tails, muted accents |
| `--color-ink` | `#e8fdf8` | Primary text (≥12.5:1 on void) |
| `--color-ink-dim` | `#9fb8b3` | Secondary text (≥6:1) |
| `--color-ink-faint` | `#5d7672` | Tertiary/decorative text |
| `--color-warn` | `#e8b64c` | T-MINUS / in-progress states |

## Typography

| Role | Font | Usage |
|---|---|---|
| Display | Archivo Black (`--font-display`) | `.title-clamp` — uppercase, line-height 0.95, headlines & wordmark |
| Body | Inter (`--font-body`) | Paragraphs, UI |
| Data | JetBrains Mono (`--font-mono`) | Telemetry, labels, buttons, tags — always with wide tracking; `.tabular` for numerals |

Scale: body 16px base; headlines use `clamp()` (hero: `clamp(2.4rem, 7.5vw, 6.5rem)`).

## Motion Language

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) for entrances; springs (stiffness 180–260, damping 18–22) for pointer-follow.
- Micro-interactions 150–300 ms; reveals ≤900 ms; scroll cinema is scrubbed, not timed.
- Transforms/opacity only. Every loop pauses off-screen and under `prefers-reduced-motion`.
- Signature moves: magnetic buttons (≤10 px lean), tilt cards (≤8°), pinned hero scrub
  (Earth scale 1 → 2.5 into mission control), two-slot video crossfade (1.6 s).

## Component Idioms

- `.hud-frame` — panel with corner ticks + blur; `.scanline` sweep for "live" panels.
- `.eng-grid` — 72px engineering grid; `.eng-grid-reactive` brightens around cursor via `--mx/--my`.
- Ghost index numerals (`38vh`, `white/[0.025]`) anchor homepage showcase sections.
- Status colors: live → accent, partial → accent-bright, upcoming → warn.
- Buttons: mono uppercase, tracking 0.18em+, min-height 44px.

## Rules

1. One primary CTA per screen; homepage sections are headline + one sentence + Explore only.
2. No emoji as icons — inline SVG (stroke 1.5) only.
3. Never place raw hex in components — use tokens.
4. All decorative layers `aria-hidden`; focus states visible (`:focus-visible` cyan outline).
5. Content lives in `src/lib/site.ts` — pages never hardcode copy that exists there.
