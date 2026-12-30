"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const isEven = index % 2 === 1;
  const rowRef = useRef<HTMLDivElement>(null);

  // Exact Portvio vertical parallax inside the overflow-hidden card frame
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const scrollImgY = useTransform(smoothScroll, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={rowRef}
      className="grid items-start gap-6 border-t border-white/[0.12] py-10 lg:grid-cols-12 lg:gap-10 lg:py-14"
    >
      {/* Year column — normal document flow, aligned to top outer corner */}
      <div
        className={`lg:col-span-4 ${
          isEven ? "lg:order-1 lg:text-left" : "lg:order-2 lg:text-right"
        }`}
      >
        <span className="font-display text-2xl tracking-tight text-white sm:text-3xl">
          {project.year}
        </span>
      </div>

      {/* Card column */}
      <div className={`lg:col-span-8 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
        <Link
          href={`/work/${project.slug}`}
          className="group block overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#1a1a1a] shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#ff5500]/45"
        >
          {/* Top bar: rounded-square category pills */}
          <div className="flex flex-wrap items-center gap-2 bg-[#1a1a1a] px-5 py-4 sm:px-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#2a2a2a] px-3 py-1.5 font-mono-index text-[11px] font-semibold tracking-wider text-white/95"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Full-bleed media with vertical scroll parallax + smooth FULL hover photo swap */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0a0807] lg:aspect-[16/8.6]">
            {/* Primary image */}
            <motion.img
              src={project.image}
              alt={project.imageAlt}
              style={{ y: scrollImgY, scale: 1.14 }}
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0 will-change-transform"
            />

            {/* Secondary image — smoothly crossfades in across the full frame on hover */}
            <motion.img
              src={project.hoverImage}
              alt={`${project.title} alternate view`}
              aria-hidden="true"
              style={{ y: scrollImgY, scale: 1.14 }}
              className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 will-change-transform"
            />
          </div>

          {/* Bottom bar: locked title left + 2-line muted description right */}
          <div className="grid items-center gap-4 bg-[#1a1a1a] px-5 py-6 sm:grid-cols-12 sm:px-6">
            <h3 className="font-display text-xl tracking-tight text-white transition-colors group-hover:text-[#ff5500] sm:col-span-5 sm:text-2xl">
              {project.title}
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-white/70 sm:col-span-7">
              {project.summary}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="border-t border-white/10 bg-[#0d0d0d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top header row matching Portvio */}
        <Reveal className="mb-10 grid items-start gap-6 sm:grid-cols-12 lg:mb-12">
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
              <span>Projects</span>
            </div>
          </div>

          <div className="sm:col-span-6">
            <h2 className="font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-4xl lg:text-5xl">
              SELECTED WORK &amp;
              <br />
              CASE STUDIES
            </h2>
          </div>

          <div className="sm:col-span-3 sm:text-right">
            <span className="text-sm font-medium text-white/80">
              {projects.length} Projects
            </span>
          </div>
        </Reveal>

        {/* Alternating rows with scroll parallax + full hover photo swap */}
        <div className="flex flex-col">
          {projects.map((project, idx) => (
            <ProjectRow key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
