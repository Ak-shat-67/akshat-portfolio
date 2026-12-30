"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Replicates Portvio's exact Overlap Detailing filler:
 * - At scrollY = 0: completely flat & hidden flush with top of About section
 * - As scrollY advances from 0 -> 100vh: skewY(0deg -> 6.14deg) + translateY(0 -> -26.4vh)
 *   so the left edge rises UP and right edge dips DOWN diagonally over the shrinking Hero.
 */
export function OverlapFiller() {
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const updateVh = () => setVh(window.innerHeight || 800);
    updateVh();
    window.addEventListener("resize", updateVh);
    return () => window.removeEventListener("resize", updateVh);
  }, []);

  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, {
    stiffness: 180,
    damping: 30,
    mass: 0.2,
  });

  const skewY = useTransform(smoothY, [0, vh], [0, 6.14]);
  const y = useTransform(smoothY, [0, vh], [0, -vh * 0.264]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[360px] overflow-x-clip"
    >
      <motion.div
        style={{ skewY, y }}
        className="h-full w-[116%] -ml-[8%] origin-center bg-[#0d0d0d] will-change-transform"
      />
    </div>
  );
}
