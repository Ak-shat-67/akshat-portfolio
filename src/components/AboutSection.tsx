"use client";

import { CornerRightDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { PortvioButton } from "@/components/PortvioButton";
import { AboutPortrait3D } from "@/components/AboutPortrait3D";
import { ScrambleText } from "@/components/ScrambleText";
import { CountUp } from "@/components/CountUp";

export function AboutSection() {
  return (
    <section id="about" className="overflow-x-clip bg-[#0d0d0d]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: 3D Depth Tilt Visor Portrait with Breathing Neon Pulse */}
          <Reveal className="lg:col-span-4">
            <AboutPortrait3D />
          </Reveal>

          {/* Right: Sparkle eyebrow + AI scramble headline + animated counters + Contact Us CTA */}
          <Reveal
            delay={0.08}
            className="flex min-w-0 flex-col justify-between gap-10 lg:col-span-8"
          >
            {/* Top: Eyebrow + Statement (responsive clamp prevents right-edge clipping) */}
            <div className="min-w-0">
              <div className="mb-6 inline-flex items-center gap-2.5 text-sm font-medium text-white">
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
                <span>About Me</span>
              </div>

              <h2
                className="font-display break-words uppercase leading-[1.08] tracking-tight text-white"
                style={{ fontSize: "clamp(1.6rem, 2.7vw, 2.55rem)" }}
              >
                AS AN{" "}
                <ScrambleText
                  text="AI & WEB DESIGNER"
                  className="text-[#ff5500]"
                  durationMs={1050}
                />
                , I DESIGN WEBSITES AND SMART DIGITAL EXPERIENCES, MERGING
                STRATEGY, IDENTITY &amp; AI TO LEAVE AN IMPRESSION.
              </h2>
            </div>

            {/* Middle: Two animated stat cards with 0→100% count-up */}
            <div
              className="grid gap-6 sm:grid-cols-2 lg:gap-8"
              style={{ perspective: 900 }}
            >
              <div className="group flex items-center justify-between gap-4 border-b border-white/10 pb-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#ff5500]/50">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="shrink-0 rounded-lg bg-[#222222] px-4 py-2.5 font-display text-2xl tracking-tight text-white shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-[#2a2a2a] group-hover:shadow-[0_12px_28px_rgba(255,85,0,0.22)] sm:text-3xl">
                    <CountUp to={100} suffix="%" durationMs={1350} />
                  </span>
                  <span className="text-sm font-medium text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 sm:text-base">
                    AI + Design Focus
                  </span>
                </div>
                <CornerRightDown
                  className="h-4 w-4 shrink-0 text-white/75 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#ff5500]"
                  aria-hidden="true"
                />
              </div>

              <div className="group flex items-center justify-between gap-4 border-b border-white/10 pb-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#ff5500]/50">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="shrink-0 rounded-lg bg-[#222222] px-4 py-2.5 font-display text-2xl tracking-tight text-white shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:bg-[#2a2a2a] group-hover:shadow-[0_12px_28px_rgba(255,85,0,0.22)] sm:text-3xl">
                    <ScrambleText text="GRAD" durationMs={750} />
                  </span>
                  <span className="text-sm font-medium text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 sm:text-base">
                    {siteConfig.qualification} Builder
                  </span>
                </div>
                <CornerRightDown
                  className="h-4 w-4 shrink-0 text-white/75 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#ff5500]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Bottom: Narrative blurb left + Signature Portvio Contact Us button right */}
            <div className="flex flex-col items-start justify-between gap-6 pt-2 sm:flex-row sm:items-end">
              <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                I partner with brands and founders to create AI-powered web
                design that drives conversion and commands attention.
              </p>

              <PortvioButton
                href="/#contact"
                label="Contact Us"
                variant="orange"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
