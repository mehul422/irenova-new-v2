"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { JSX } from "react";

interface SplitTextProps {
  /** Each entry is an explicit line; words within a line wrap naturally. */
  lines: string[];
  as?: keyof Pick<JSX.IntrinsicElements, "h1" | "h2" | "h3" | "p">;
  className?: string;
  /** Append an accent-cyan period to the final word. */
  accentDot?: boolean;
  delay?: number;
}

/**
 * Word-level cinematic reveal: every word rises out of its own clip
 * mask with a staggered expo ease — the signature "shutter" text of
 * high-end launch sites. Screen readers get the plain sentence via
 * aria-label; the animated words are presentation-only.
 */
export default function SplitText({
  lines,
  as: Tag = "h2",
  className = "",
  accentDot = false,
  delay = 0,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  let wordIndex = 0;

  if (reduced) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
            {accentDot && i === lines.length - 1 && <span className="text-accent">.</span>}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={lines.join(" ") + (accentDot ? "." : "")}>
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <span key={lineIdx} aria-hidden className="block">
            {words.map((word, w) => {
              const isLastWord = lineIdx === lines.length - 1 && w === words.length - 1;
              const i = wordIndex++;
              return (
                <span
                  key={w}
                  className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: "115%" }}
                    whileInView={{ y: "0%" }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.85,
                      delay: delay + i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                    {accentDot && isLastWord && <span className="text-accent">.</span>}
                    {w < words.length - 1 ? " " : ""}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
