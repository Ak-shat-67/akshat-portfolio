"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Portvio-style smooth trailing cursor dot:
 * - Tracks pointer position with a silky spring delay
 * - Expands gently when hovering links or buttons
 * - Automatically hidden on touch / mobile devices
 */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    // Skip on coarse/touch pointers
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, [role='button']")
      );
      setHovering(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: hovering ? 2.1 : 1,
        opacity: hovering ? 0.9 : 1,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="pointer-events-none fixed left-0 top-0 z-[999] hidden h-3.5 w-3.5 rounded-full bg-white mix-blend-difference md:block"
    />
  );
}
