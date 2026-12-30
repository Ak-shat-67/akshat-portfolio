"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * About Me visor portrait with:
 * - Subtle breathing neon-orange visor glow pulse
 * - Smooth 3D perspective tilt + inner image depth parallax
 * - Soft dynamic glass reflection following the cursor
 */
export function AboutPortrait3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 22, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 22, mass: 0.35 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const imgX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const imgY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["10%", "90%"]);

  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255, 130, 50, 0.25) 0%, transparent 55%)`
  );

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full w-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[4/5] h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#1a0900] shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-shadow duration-500 hover:border-[#ff5500]/55 hover:shadow-[0_26px_70px_rgba(255,85,0,0.22)] lg:aspect-auto lg:min-h-[520px]"
      >
        {/* Inner portrait with smooth depth parallax */}
        <motion.img
          src="/images/about-ai.jpg"
          alt="Futuristic AI and Web Designer portrait with glowing orange visor"
          style={{ x: imgX, y: imgY, scale: 1.06 }}
          className="h-full w-full object-cover object-center will-change-transform"
        />

        {/* Breathing neon-orange pulse aligned right along the visor line */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.18, 0.72, 0.18],
            scaleX: [0.92, 1.06, 0.92],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute left-[52%] top-[36%] h-7 w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6600] blur-xl mix-blend-screen"
        />

        {/* Soft cursor-tracked radial glass glare */}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Subtle corner cyber index tag */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5500] opacity-80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff5500]" />
          </span>
          <span className="font-mono-index text-[10px] tracking-widest text-white/90">
            AI · ONLINE
          </span>
        </div>
      </motion.div>
    </div>
  );
}
