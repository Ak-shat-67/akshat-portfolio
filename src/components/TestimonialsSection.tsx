"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: string;
  initials: string;
  accentGradient: string;
}

const testimonials: Testimonial[] = [
  {
    id: "01",
    quote:
      "AKSHAT COMBINES SHARP VISUAL TASTE WITH PRACTICAL AI KNOWLEDGE. HE TURNED OUR ROUGH IDEA INTO A FAST, MODERN WEBSITE THAT ACTUALLY CONVERTS.",
    name: "Rohan Mehta",
    role: "Founder",
    company: "Northstar Digital",
    rating: "5.0",
    initials: "RM",
    accentGradient:
      "radial-gradient(circle at 30% 28%, #ff6a00 0%, #c82a00 45%, #160900 100%)",
  },
  {
    id: "02",
    quote:
      "CLEAN TYPOGRAPHY, SMOOTH MOTION, AND THOUGHTFUL AI WORKFLOWS. EVERY ITERATION WAS FAST, CLEAR, AND EXCEEDED WHAT WE EXPECTED.",
    name: "Ananya Verma",
    role: "Product Lead",
    company: "Studio Kroma",
    rating: "4.9",
    initials: "AV",
    accentGradient:
      "radial-gradient(circle at 70% 25%, #ff5500 0%, #991a00 50%, #120806 100%)",
  },
  {
    id: "03",
    quote:
      "FROM WIREFRAME TO LAUNCH, WORKING WITH AKSHAT FELT EFFORTLESS. HE DELIVERED A RESPONSIVE SITE WITH REAL ATTENTION TO DETAIL.",
    name: "Kabir Sharma",
    role: "Creative Director",
    company: "BriefLab",
    rating: "4.9",
    initials: "KS",
    accentGradient:
      "radial-gradient(circle at 40% 35%, #ff771a 0%, #a81c00 48%, #0e0907 100%)",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  function handlePrev() {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }

  function handleNext() {
    setIndex((prev) => (prev + 1) % testimonials.length);
  }

  return (
    <section
      id="testimonials"
      className="border-t border-white/10 bg-[#0d0d0d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top header row matching Portvio */}
        <Reveal className="mb-12 grid items-start gap-6 sm:grid-cols-12 lg:mb-14">
          <div className="sm:col-span-3">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-white">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#ff5500]"
              >
                <path
                  d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
                  fill="currentColor"
                />
              </svg>
              <span>Testimonials</span>
            </div>
          </div>

          <div className="sm:col-span-6">
            <h2 className="font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-4xl lg:text-5xl">
              TRUSTED BY
              <br />
              CLIENTS WORLDWIDE
            </h2>
          </div>

          <div className="sm:col-span-3 sm:text-right">
            <span className="font-mono-index text-xs font-medium tracking-wider text-white/75">
              4.9 / 5.0 RATING
            </span>
          </div>
        </Reveal>

        {/* Main rounded card container */}
        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616] p-4 sm:p-6">
            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Editorial client visual frame */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/4.2] h-full w-full overflow-hidden rounded-xl bg-[#0e0907] lg:min-h-[420px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      style={{ background: current.accentGradient }}
                      className="flex h-full w-full flex-col justify-between p-7 sm:p-9"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-index text-xs tracking-widest text-white/80">
                          REVIEW {current.id}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-3 py-1 font-mono-index text-xs text-white backdrop-blur-sm">
                          <Star
                            className="h-3.5 w-3.5 fill-[#ff8a4c] text-[#ff8a4c]"
                            aria-hidden="true"
                          />
                          {current.rating}
                        </span>
                      </div>

                      <div className="my-auto flex flex-col items-start">
                        <span className="font-display text-7xl tracking-tight text-white/95 drop-shadow-2xl sm:text-8xl">
                          {current.initials}
                        </span>
                        <span className="mt-2 font-mono-index text-[11px] uppercase tracking-[0.2em] text-white/75">
                          {current.company}
                        </span>
                      </div>

                      <p className="font-mono-index text-[10px] uppercase tracking-widest text-white/55">
                        Sample Testimonial · Swap anytime
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Right: Bold uppercase quote + author + prev/next controls */}
              <div className="flex flex-col justify-between gap-10 py-2 lg:col-span-7 lg:pr-4">
                <div className="min-h-[180px] sm:min-h-[210px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.blockquote
                      key={current.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display uppercase leading-[1.14] tracking-tight text-white"
                      style={{ fontSize: "clamp(1.25rem, 2.2vw, 2rem)" }}
                    >
                      &ldquo;{current.quote}&rdquo;
                    </motion.blockquote>
                  </AnimatePresence>
                </div>

                {/* Bottom row with hairline divider */}
                <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
                  <div>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="font-display text-base tracking-tight text-white sm:text-lg">
                          {current.name}
                        </p>
                        <p className="mt-0.5 text-xs text-white/60 sm:text-sm">
                          {current.role} · {current.company}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-3">
                    <span className="mr-1 font-mono-index text-xs tracking-widest text-white/55">
                      {current.id}/0{testimonials.length}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#222222] text-white transition-colors hover:border-[#ff5500] hover:bg-[#ff5500]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#222222] text-white transition-colors hover:border-[#ff5500] hover:bg-[#ff5500]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
