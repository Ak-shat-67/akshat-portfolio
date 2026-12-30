"use client";

interface RollingTextProps {
  text: string;
  className?: string;
  /** Delay between consecutive characters in milliseconds */
  staggerMs?: number;
  /** Optional class for the duplicate hover row (defaults to same color) */
  hoverClassName?: string;
}

/**
 * Portvio signature micro-interaction:
 * Two stacked character-by-character rows inside an overflow-hidden mask.
 * On parent `.group` hover, each character rolls upward in a crisp left-to-right wave.
 */
export function RollingText({
  text,
  className = "",
  staggerMs = 16,
  hoverClassName = "",
}: RollingTextProps) {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex overflow-hidden leading-[1.15] ${className}`}>
      <span className="sr-only">{text}</span>
      {chars.map((char, idx) => {
        const displayChar = char === " " ? "\u00A0" : char;
        const delay = `${idx * staggerMs}ms`;

        return (
          <span
            key={`${idx}-${char}`}
            aria-hidden="true"
            className="relative inline-block overflow-hidden"
          >
            <span
              className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
              style={{ transitionDelay: delay }}
            >
              {displayChar}
            </span>
            <span
              className={`absolute inset-x-0 top-full block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full ${hoverClassName}`}
              style={{ transitionDelay: delay }}
            >
              {displayChar}
            </span>
          </span>
        );
      })}
    </span>
  );
}
