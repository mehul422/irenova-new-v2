/**
 * Orbital-mechanics backdrop for the roadmap: concentric transfer
 * orbits with satellites in motion (SMIL — zero JS) around a glowing
 * planet node. Purely decorative; hidden from screen readers and
 * frozen under reduced motion via the static fallback ring styles.
 */
export default function OrbitalMap({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 600 600" className="h-full w-full opacity-60">
        <defs>
          <radialGradient id="om-planet" cx="50%" cy="50%">
            <stop offset="0%" stopColor="rgba(46,232,200,0.9)" />
            <stop offset="45%" stopColor="rgba(46,232,200,0.25)" />
            <stop offset="100%" stopColor="rgba(46,232,200,0)" />
          </radialGradient>
        </defs>

        <circle cx="300" cy="300" r="34" fill="url(#om-planet)" />
        <circle cx="300" cy="300" r="12" fill="rgba(46,232,200,0.85)" />

        {[110, 175, 245].map((r, i) => (
          <ellipse
            key={r}
            cx="300"
            cy="300"
            rx={r}
            ry={r * 0.62}
            fill="none"
            stroke="rgba(46,232,200,0.28)"
            strokeWidth="1"
            strokeDasharray={i === 1 ? "5 7" : "2 6"}
            transform={`rotate(${i * 24 - 18} 300 300)`}
          />
        ))}

        {/* Transfer arc */}
        <path
          d="M 300 190 Q 470 220 452 395"
          fill="none"
          stroke="rgba(139,252,230,0.4)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />

        {[
          { r: 110, ry: 0.62, dur: "14s", rot: -18, size: 4 },
          { r: 175, ry: 0.62, dur: "23s", rot: 6, size: 3.2 },
          { r: 245, ry: 0.62, dur: "36s", rot: 30, size: 3.6 },
        ].map((o, i) => (
          <g key={i} transform={`rotate(${o.rot} 300 300)`}>
            <circle r={o.size} fill="rgba(139,252,230,0.95)">
              <animateMotion
                dur={o.dur}
                repeatCount="indefinite"
                path={`M ${300 + o.r} 300 A ${o.r} ${o.r * o.ry} 0 1 1 ${300 - o.r} 300 A ${o.r} ${o.r * o.ry} 0 1 1 ${300 + o.r} 300`}
              />
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}
