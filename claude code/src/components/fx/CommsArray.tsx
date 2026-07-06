/**
 * Deep-space comms backdrop for the contact page: a large ground-array
 * reticle with a sweeping beam and expanding transmission pulses.
 * CSS-only; animations halt under reduced motion via global rules.
 */
export default function CommsArray({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <div className="relative h-full w-full">
        {/* Concentric array rings */}
        {[100, 76, 52, 28].map((size) => (
          <div
            key={size}
            style={{ width: `${size}%`, height: `${size}%` }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20"
          />
        ))}
        {/* Cross hairs */}
        <div className="absolute top-1/2 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent/25 to-transparent" />
        <div className="absolute top-0 left-1/2 h-full w-px bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
        {/* Sweeping beam */}
        <div className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(46,232,200,0.22),transparent_14%)]" style={{ animationDuration: "9s" }} />
        {/* Transmission pulses */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ animationDelay: `${i * 1.3}s` }}
            className="absolute top-1/2 left-1/2 h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 animate-[comms-pulse_3.9s_ease-out_infinite] rounded-full border border-accent/40"
          />
        ))}
        {/* Station node */}
        <div className="pulse-dot absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </div>
    </div>
  );
}
