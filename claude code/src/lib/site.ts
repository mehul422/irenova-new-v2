/**
 * Irenova — single source of truth for site content.
 * All copy, dates, telemetry ranges and navigation live here.
 */

export const SITE = {
  name: "IRENOVA",
  motto: "WE GIVE GRAVITY A CHALLENGE",
  tagline: "The Platform Behind Aerospace.",
  description:
    "Irenova builds ARX — the world's first Generative Aerospace Engine for rocketry. Slash design cycles by 90% and automate manual simulation.",
  url: "https://irenova.space",
  version: "GEN_AI V.1.0",
} as const;

/** ARX 1.5 shipped — counts up (T-PLUS). */
export const ARX_15_RELEASE = new Date("2026-02-13T00:00:00Z");
/** ARX 2.0 target — counts down (T-MINUS). */
export const ARX_20_TARGET = new Date("2026-08-01T00:00:00Z");

export const NAV_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/modules", label: "Modules" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/updates", label: "Updates" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 90, suffix: "%", label: "Less Manual Calc" },
  { value: 10, suffix: "x", label: "Iteration Speed" },
  { value: 0, suffix: "", label: "Guesswork", display: "ZERO" },
] as const;

export interface Module {
  id: string;
  code: string;
  name: string;
  short: string;
  description: string;
  status: string;
  statusLevel: "live" | "partial" | "soon";
  details: string[];
}

export const MODULES: Module[] = [
  {
    id: "module-a",
    code: "A",
    name: "Intelligent Motor Optimization",
    short: "AI-driven propulsion design, accurate to within a 2% margin of error.",
    description:
      "AI-driven motor optimization using advanced propellant looping algorithms, delivering high-precision performance results within a 2% margin of error.",
    status: "Fully functional.",
    statusLevel: "live",
    details: [
      "Advanced propellant looping algorithms iterate through thousands of grain geometries and burn profiles autonomously.",
      "Performance predictions validated within a 2% margin of error against static-fire data.",
      "Thrust curves, chamber pressure envelopes and mass flow profiles generated in seconds, not days.",
      "Direct export into Module R architectures and Module X simulation pipelines.",
    ],
  },
  {
    id: "module-r",
    code: "R",
    name: "Guided Rocket Architecture System",
    short: "A full 2D/3D workspace for designing simulation-ready rockets.",
    description:
      "A comprehensive rocket component system with an advanced 2D/3D workspace, enabling engineers to design, modify, and export fully simulation-ready rockets.",
    status: "Manual mode ready. Auto mode coming in version 1.5.",
    statusLevel: "partial",
    details: [
      "Component-level architecture: nose cones, airframes, fin cans, recovery systems, avionics bays and staging hardware.",
      "Advanced 2D/3D workspace with parametric editing and live mass, CG and CP feedback.",
      "Every build exports fully simulation-ready — no manual cleanup, no format friction.",
      "Auto mode will generate complete architectures from mission constraints alone.",
    ],
  },
  {
    id: "module-x",
    code: "X",
    name: "Real-Time Simulation & Data Visualization",
    short: "Full-flight simulation with mission-critical insight, in real time.",
    description:
      "Run accurate full-flight simulations on your custom builds and visualize mission-critical data with real-time engineering insights.",
    status: "In production, coming in version 2.",
    statusLevel: "soon",
    details: [
      "Full six-degrees-of-freedom flight simulation across every phase: ignition, boost, coast, apogee, recovery.",
      "Real-time telemetry visualization — velocity, altitude, stability margin, dynamic pressure and more.",
      "Mission-critical insight surfaced automatically: flutter risk, over-stability, recovery loads.",
      "Built to close the loop between design intent and flight reality.",
    ],
  },
];

export const MODE_X = {
  id: "mode-x",
  name: "Mode X — Unified Rocket Intelligence",
  short: "Three inputs. Tens of thousands of validated simulations. One mission-ready rocket.",
  description:
    "Mode X integrates Modules A, R, and X into one end-to-end workflow. Input only three values and ARX generates a fully built rocket design, validates it across tens of thousands of simulated rockets, and returns mission-ready outputs. Coming in version 2.",
} as const;

export const INTEGRATIONS = ["OpenRocket", "OpenMotor", "RasAero", "MATLAB", "Python"] as const;

export interface RoadmapItem {
  version: string;
  title: string;
  status: "released" | "in-progress" | "planned";
  date: string;
  points: string[];
}

export const ROADMAP: RoadmapItem[] = [
  {
    version: "ARX 1.0",
    title: "Foundation — the Generative Aerospace Engine goes live",
    status: "released",
    date: "2025",
    points: [
      "Module A ships fully functional with AI-driven motor optimization.",
      "Module R manual mode: full 2D/3D rocket architecture workspace.",
      "Core integrations with OpenRocket, OpenMotor, RasAero, MATLAB and Python.",
    ],
  },
  {
    version: "ARX 1.5",
    title: "Validation — accuracy proven, workflows hardened",
    status: "released",
    date: "February 2026",
    points: [
      "Simulation accuracy validated to 2,000 feet across Modules A and R.",
      "Platform declared ready for real, hands-on engineering use.",
      "Module R auto mode enters final integration.",
    ],
  },
  {
    version: "ARX 2.0",
    title: "Unification — Mode X and the full simulation stack",
    status: "in-progress",
    date: "August 2026",
    points: [
      "Module X: real-time full-flight simulation and data visualization.",
      "Mode X: three inputs in, mission-ready rocket out — validated across tens of thousands of simulated rockets.",
      "User payments and account verification unlock secure, verified access for individual engineers and teams.",
    ],
  },
  {
    version: "BEYOND",
    title: "Scale — the platform behind aerospace",
    status: "planned",
    date: "2027+",
    points: [
      "Expanded propulsion classes and vehicle categories.",
      "Collaborative mission workspaces for teams and institutions.",
      "A generative engine that designs alongside you — from first sketch to flight.",
    ],
  },
];

export interface ReleaseNote {
  tag: string;
  title: string;
  status: "T-PLUS" | "T-MINUS";
  body: string[];
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    tag: "PATCH NOTES // ArX 1.5",
    title: "Simulation accuracy validated to 2,000 feet",
    status: "T-PLUS",
    body: [
      "Both Module A and Module R are now delivering exceptionally accurate results up to an altitude of 2,000 feet. This means the platform is ready for real, hands-on use.",
      "You are encouraged to jump into the app and begin designing, simulating, and testing rockets as you see fit — the results within this verified range are reliable enough to inform genuine engineering decisions.",
    ],
  },
  {
    tag: "ArX 2.0 // RELEASE UPDATES",
    title: "Latest Release Updates",
    status: "T-MINUS",
    body: [
      "This release marks a significant milestone in the maturation of the ARX platform. We have made substantial progress across the core simulation stack, and we want to give our engineering community a transparent look at exactly where things stand, what is landing next, and how you can begin putting the platform to work today.",
      "User payments and account verification are on the immediate horizon and are scheduled to arrive in the very next application update. This will unlock secure, verified access for individual engineers and teams.",
    ],
  },
];

/** Homepage cinematic sections: one headline, one sentence, one Explore. */
export const SHOWCASES = [
  {
    tag: "GEN_AI V.1.0",
    headline: "One engine. Every phase of flight.",
    line: "ARX is the world's first Generative Aerospace Engine — design, optimize and simulate rockets in one unified platform.",
    href: "/platform",
    cta: "Explore the Platform",
  },
  {
    tag: "MODULES A / R / X",
    headline: "Three modules. Zero guesswork.",
    line: "Intelligent motor optimization, guided rocket architecture and real-time flight simulation — engineered to work as one.",
    href: "/modules",
    cta: "Explore the Modules",
  },
  {
    tag: "MODE X",
    headline: "Three inputs. One mission-ready rocket.",
    line: "Mode X validates your design across tens of thousands of simulated rockets before you commit a single part.",
    href: "/modules#mode-x",
    cta: "Explore Mode X",
  },
  {
    tag: "TRAJECTORY",
    headline: "Built in the open. Shipping on schedule.",
    line: "From validated accuracy at 2,000 feet to full-stack simulation in ARX 2.0 — follow every milestone.",
    href: "/roadmap",
    cta: "Explore the Roadmap",
  },
  {
    tag: "MISSION LOG",
    headline: "Every release, documented like a mission.",
    line: "Patch notes, validation reports and launch windows — full transparency from T-minus to T-plus.",
    href: "/updates",
    cta: "Explore Updates",
  },
  {
    tag: "THE COMPANY",
    headline: "We give gravity a challenge.",
    line: "Irenova exists to put serious aerospace engineering tools in the hands of everyone who dares to build.",
    href: "/company",
    cta: "Explore Irenova",
  },
] as const;

/** Raptor-class full-flow engine figures shown around the /platform centerpiece. */
export const ENGINE_STATS = [
  { label: "THRUST (SL)", value: "2,260 kN", detail: "Full-flow staged combustion" },
  { label: "CHAMBER PRESSURE", value: "300 bar", detail: "Highest-class operating Pc" },
  { label: "SPECIFIC IMPULSE", value: "327 s", detail: "Sea level · 350 s vacuum" },
  { label: "MIXTURE RATIO", value: "3.6 : 1", detail: "LOX / CH₄ full-flow cycle" },
  { label: "TURBOPUMP", value: "30,400 RPM", detail: "Dual-shaft oxidizer + fuel" },
  { label: "MASS FLOW", value: "650 kg/s", detail: "Combined propellant flow" },
  { label: "ENGINE TEMP", value: "3,540 K", detail: "Chamber core, regen-cooled" },
  { label: "EXPANSION RATIO", value: "34.3 : 1", detail: "Sea-level optimized bell" },
  { label: "AI OPTIMIZATION", value: "RUNNING", detail: "Module A propellant loop 87%" },
  { label: "SIM COVERAGE", value: "10,412 runs", detail: "Module X validation sweep" },
] as const;
