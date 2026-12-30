"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const GLYPHS = "01AI<>/_#%$*+=&";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** Duration in ms for the decode wave */
  durationMs?: number;
}

/**
 * Cyber / AI character scramble decode effect:
 * Decodes glyphs left-to-right into crisp target text when scrolled into view,
 * and replays cleanly on hover.
 */
export function ScrambleText({
  text,
  className = "",
  durationMs = 950,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  function runScramble() {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    const startTime = performance.now();
    const chars = Array.from(text);

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const revealedCount = Math.floor(progress * chars.length);

      const next = chars
        .map((char, idx) => {
          if (char === " " || char === "&") return char;
          if (idx < revealedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    if (inView) {
      runScramble();
    }
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text]);

  return (
    <span
      ref={ref}
      onMouseEnter={runScramble}
      className={`cursor-default ${className}`}
    >
      {display}
    </span>
  );
}
