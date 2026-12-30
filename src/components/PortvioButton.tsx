"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PortvioButtonProps {
  href: string;
  label: string;
  variant?: "orange" | "white";
  className?: string;
}

/**
 * Exact Portvio Start a Project hover animation:
 * - Inner left icon square expands horizontally to fill the entire interior
 *   (leaving a crisp ~3px outer frame in the button's original color)
 * - Arrow stays anchored left and smoothly rotates -45deg (→ to ↗)
 * - Label stays in place and smoothly flips color for high contrast
 */
export function PortvioButton({
  href,
  label,
  variant = "orange",
  className = "",
}: PortvioButtonProps) {
  const isOrange = variant === "orange";

  return (
    <Link
      href={href}
      className={`group relative inline-flex w-fit items-center overflow-hidden rounded-lg p-[3px] pr-6 text-sm font-semibold ${
        isOrange
          ? "bg-[#ff5500] text-white"
          : "bg-white text-[#0d0d0d]"
      } ${className}`}
    >
      {/* Expanding inner square fill anchored to the left */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[3px] left-[3px] top-[3px] w-10 rounded-[6px] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-[calc(100%-6px)] ${
          isOrange ? "bg-white" : "bg-[#0d0d0d]"
        }`}
      />

      {/* Arrow anchored left, rotates -45deg (→ to ↗) */}
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center transition-colors duration-300 ${
          isOrange ? "text-[#0d0d0d]" : "text-white"
        }`}
      >
        <ArrowRight className="h-4 w-4 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45" />
      </span>

      {/* Label stays anchored in place and flips color against expanding fill */}
      <span
        className={`relative z-10 ml-3.5 whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOrange ? "group-hover:text-[#0d0d0d]" : "group-hover:text-white"
        }`}
      >
        {label}
      </span>
    </Link>
  );
}
