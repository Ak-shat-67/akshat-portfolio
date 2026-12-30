"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  className?: string;
}

/**
 * Custom Akshat brand lockup (Concept 2):
 * - Bold white rounded squircle badge with geometric "A" + 4-point AI spark cutout
 * - Crisp vector SVG so it adapts cleanly over fiery orange Hero AND dark #0d0d0d Header/Footer
 * - Magnetic cursor pull + crisp tilt spring physics
 */
export function BrandLogo({ className = "" }: BrandLogoProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.3 });
  const rotate = useSpring(rawRotate, { stiffness: 260, damping: 18, mass: 0.3 });

  function handleMouseMove(e: MouseEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    rawX.set(Math.max(-8, Math.min(8, relX * 0.22)));
    rawY.set(Math.max(-6, Math.min(6, relY * 0.28)));
    rawRotate.set(Math.max(-14, Math.min(14, relX * 0.35)));
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
    rawRotate.set(0);
  }

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={`group inline-flex items-center gap-3 will-change-transform ${className}`}
    >
      {/* Crisp vector Concept 2 badge: white squircle + A + 4-point AI spark */}
      <motion.span
        style={{ rotate }}
        className="flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105"
      >
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full drop-shadow-sm"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* White rounded squircle badge */}
          <path
            d="M50 4 C82 4 96 18 96 50 C96 82 82 96 50 96 C18 96 4 82 4 50 C4 18 18 4 50 4 Z"
            fill="#FFFFFF"
          />
          {/* Bold geometric A cutout in signature vermilion orange */}
          <path
            d="M41 25 H59 L79 75 H65.5 L60.8 63 H39.2 L34.5 75 H21 L41 25 Z"
            fill="#e83f00"
          />
          {/* Centered 4-point AI spark negative space inside the A */}
          <path
            d="M50 38 C51.2 48 52 50 64 52 C52 54 51.2 56 50 66 C48.8 56 48 54 36 52 C48 50 48.8 48 50 38 Z"
            fill="#FFFFFF"
          />
        </svg>
      </motion.span>

      <span className="font-display inline-block origin-left whitespace-nowrap text-base uppercase tracking-[-0.02em] text-white sm:text-lg">
        {siteConfig.brandUpper}
      </span>
    </motion.span>
  );
}
