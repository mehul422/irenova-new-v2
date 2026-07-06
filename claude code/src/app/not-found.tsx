import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs tracking-[0.5em] text-warn uppercase">
        Signal Lost // 404
      </p>
      <h1 className="title-clamp mt-6 text-5xl text-white glow-text md:text-7xl">
        Trajectory Unknown
      </h1>
      <p className="mt-6 max-w-md text-ink-dim">
        The coordinates you requested don&apos;t resolve to any known orbit.
      </p>
      <div className="mt-10">
        <MagneticButton href="/" variant="solid">
          Return to Mission Control
        </MagneticButton>
      </div>
    </section>
  );
}
