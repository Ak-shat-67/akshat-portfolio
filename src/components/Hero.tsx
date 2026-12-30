"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CornerDownRight } from "lucide-react";
import { siteConfig } from "@/data/site";

const carouselPills = [
  "Web Design",
  "AI Workflows",
  "Product Design",
  "UI/UX Systems",
  "Prompt Design",
  "Frontend Build",
];

export function Hero() {
  const slides = siteConfig.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [vh, setVh] = useState(800);
  const current = slides[activeIndex];
  const nextIndex = (activeIndex + 1) % slides.length;

  useEffect(() => {
    const updateVh = () => setVh(window.innerHeight || 800);
    updateVh();
    window.addEventListener("resize", updateVh);
    return () => window.removeEventListener("resize", updateVh);
  }, []);

  // Global window scrollY for exact Portvio sticky scale/recede effect
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, {
    stiffness: 180,
    damping: 30,
    mass: 0.2,
  });

  const heroScale = useTransform(smoothY, [0, vh], [1, 0.72]);
  const heroY = useTransform(smoothY, [0, vh], [0, -vh * 0.203]);
  const imageScale = useTransform(smoothY, [0, vh], [1, 1.08]);

  // Auto-advance hero portrait carousel smoothly every 5.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  return (
    <section
      id="top"
      className="sticky top-0 z-[1] h-screen w-full overflow-hidden bg-[#0d0d0d]"
    >
      <motion.div
        style={{ scale: heroScale, y: heroY }}
        className="relative flex h-full w-full origin-center flex-col justify-between overflow-hidden bg-[#b82000] will-change-transform"
      >
        {/* Base intense fiery orange-red radial gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 26% 32%, #ff7300 0%, #ee3f00 36%, #b81900 72%, #5e0700 100%)",
          }}
        />

        {/* 3-slide full-bleed background portraits with smooth crossfade */}
        <motion.div
          style={{ scale: imageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 35%, rgba(255,100,0,0.12) 0%, rgba(180,25,0,0.1) 45%, rgba(45,4,0,0.42) 100%)",
                }}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Top spacer for fixed Header */}
        <div className="h-20 shrink-0 sm:h-24" aria-hidden="true" />

        {/* Mid-layer floating UI: Left tagline + Right 01/03 thumbnail switcher */}
        <div className="relative z-10 mx-auto flex w-full flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            {/* Left tagline with 4-square pixel cross mark */}
            <motion.div
              key={`tagline-${current.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-w-[300px] items-start gap-4 md:ml-[10%]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="mt-1 shrink-0"
              >
                <rect x="9" y="1" width="6" height="6" fill="#FFFFFF" />
                <rect x="9" y="17" width="6" height="6" fill="#FFFFFF" />
                <rect x="1" y="9" width="6" height="6" fill="#FFFFFF" />
                <rect x="17" y="9" width="6" height="6" fill="#FFFFFF" />
              </svg>

              <p className="text-base font-medium leading-snug text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.3)] sm:text-lg">
                {current.tagline}
              </p>
            </motion.div>

            {/* Right floating thumbnail card switcher (01/03) */}
            <div className="flex flex-col items-center self-end md:mr-[6%] md:self-auto">
              <div className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={`View slide ${slides[nextIndex].id}: ${slides[nextIndex].label}`}
                  className="group relative h-24 w-24 cursor-pointer overflow-hidden rounded-xl border border-white/25 bg-[#b82d00] shadow-2xl transition-transform duration-300 hover:scale-[1.03] sm:h-28 sm:w-28"
                >
                  <img
                    src={slides[nextIndex].image}
                    alt={slides[nextIndex].label}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero slide"
                  className="flex h-24 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/35 sm:h-28 sm:w-9"
                >
                  <CornerDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <span className="mt-2 font-mono-index text-xs font-medium tracking-widest text-white/95 drop-shadow">
                {current.id}/0{slides.length}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom band: Properly sized Unbounded AKSHAT® + Subcopy + Marquee pills */}
        <div className="relative z-10 flex w-full flex-col gap-5 pb-8 sm:gap-6 sm:pb-10">
          <div className="w-full select-none overflow-hidden px-4 sm:px-6">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="hero-wordmark flex w-full items-start justify-center whitespace-nowrap text-center uppercase text-white"
              style={{
                fontSize: "clamp(2.8rem, 12.6vw, 15.5rem)",
              }}
            >
              <span>{siteConfig.hero.wordmark}</span>
              <span
                className="ml-[0.03em] inline-block"
                style={{
                  fontSize: "0.7em",
                  lineHeight: 0.85,
                }}
              >
                ®
              </span>
            </motion.h1>
          </div>

          {/* Bottom row with clean breathing room */}
          <div className="flex w-full flex-col justify-between gap-4 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-10">
            <p className="max-w-md text-sm font-medium leading-snug text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] sm:text-base">
              Graduate partnering with brands to craft AI-powered websites that
              drive conversion and command attention.
            </p>

            <div
              className="marquee-mask w-full overflow-hidden lg:max-w-[52%]"
              aria-label="Core capabilities carousel"
            >
              <div className="animate-marquee gap-3">
                {[...carouselPills, ...carouselPills].map((pill, idx) => (
                  <span
                    key={`${pill}-${idx}`}
                    className="whitespace-nowrap rounded-lg border border-white/20 bg-white/15 px-4 py-2 text-xs font-medium tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white/25 sm:text-sm"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
