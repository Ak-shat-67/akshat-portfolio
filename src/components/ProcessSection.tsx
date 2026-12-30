"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface ProcessCardData {
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  initialStepY: number;
  effectType: "orbit" | "float-tilt" | "cube-pulse" | "launch-bob";
}

const processSteps: ProcessCardData[] = [
  {
    index: "//01",
    title: "Ideation & Strategy",
    description:
      "My approach begins with understanding your objectives, identifying your target audience, and mapping where AI adds real value.",
    image: "/images/process-01.jpg",
    imageAlt: "3D obsidian rings framing a glowing orange spark node",
    initialStepY: 0,
    effectType: "orbit",
  },
  {
    index: "//02",
    title: "Wireframe & Design",
    description:
      "Shaping clean editorial layouts, bold typography, and intuitive flows so every screen feels intentional and effortless.",
    image: "/images/process-02.jpg",
    imageAlt: "3D floating smoked-glass wireframe UI layout planes",
    initialStepY: 70,
    effectType: "float-tilt",
  },
  {
    index: "//03",
    title: "AI & Web Build",
    description:
      "Engineering fast, responsive websites with Next.js, Framer Motion, and reliable AI workflows built for real users.",
    image: "/images/process-03.jpg",
    imageAlt: "3D beveled obsidian glass cube with glowing orange neural core",
    initialStepY: 140,
    effectType: "cube-pulse",
  },
  {
    index: "//04",
    title: "Launch & Support",
    description:
      "Testing across every breakpoint, deploying cleanly, and refining the experience based on real feedback and performance.",
    image: "/images/process-04.jpg",
    imageAlt: "3D aerodynamic black glass monolith with orange energy ring",
    initialStepY: 210,
    effectType: "launch-bob",
  },
];

function AnimatedProcessVisual({ step }: { step: ProcessCardData }) {
  const maskStyle = {
    WebkitMaskImage: "radial-gradient(circle, black 56%, transparent 98%)",
    maskImage: "radial-gradient(circle, black 56%, transparent 98%)",
  };

  const motionProps = (() => {
    switch (step.effectType) {
      case "orbit":
        return {
          animate: {
            rotateZ: [0, 360],
            rotateX: [8, -8, 8],
            scale: [1, 1.06, 1],
          },
          transition: {
            rotateZ: { duration: 18, repeat: Infinity, ease: "linear" as const },
            rotateX: { duration: 5, repeat: Infinity, ease: "easeInOut" as const },
            scale: { duration: 3.6, repeat: Infinity, ease: "easeInOut" as const },
          },
        };
      case "float-tilt":
        return {
          animate: {
            y: [0, -10, 0],
            rotateX: [10, -8, 10],
            rotateY: [-14, 14, -14],
          },
          transition: {
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };
      case "cube-pulse":
        return {
          animate: {
            rotateY: [-20, 20, -20],
            rotateX: [14, -10, 14],
            scale: [0.96, 1.06, 0.96],
          },
          transition: {
            duration: 6.2,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };
      case "launch-bob":
        return {
          animate: {
            y: [5, -13, 5],
            x: [-3, 4, -3],
            rotateZ: [-4, 4, -4],
            rotateY: [-16, 16, -16],
          },
          transition: {
            duration: 4.4,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };
    }
  })();

  return (
    <div
      style={{ perspective: 900 }}
      className="relative my-4 flex items-center justify-center"
    >
      {/* Subtle continuous ambient orange core glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.16, 0.42, 0.16], scale: [0.85, 1.15, 0.85] }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute h-24 w-24 rounded-full bg-[#ff5500] blur-2xl"
      />

      <motion.img
        src={step.image}
        alt={step.imageAlt}
        animate={motionProps.animate}
        transition={motionProps.transition}
        className="relative aspect-square w-40 object-contain mix-blend-lighten will-change-transform sm:w-44"
        style={{
          ...maskStyle,
          transformStyle: "preserve-3d",
        }}
      />
    </div>
  );
}

function ProcessCard({
  step,
  index,
  smoothProgress,
  hoveredIndex,
  setHoveredIndex,
}: {
  step: ProcessCardData;
  index: number;
  smoothProgress: ReturnType<typeof useSpring>;
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
}) {
  // Cards begin stepped down (0, 70, 140, 210px) and gradually glide UP
  // to sit 100% level and equal (y = 0) by 80% scroll progress.
  const y = useTransform(
    smoothProgress,
    [0, 0.8],
    [step.initialStepY, 0]
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.14 + index * 0.1],
    [0.25, 1]
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.78],
    [0.95, 1]
  );
  const barScaleX = useTransform(
    smoothProgress,
    [index * 0.12, 0.8],
    [0.15, 1]
  );

  const isHovered = hoveredIndex === index;
  const isDimmed = hoveredIndex !== null && hoveredIndex !== index;

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`h-full will-change-transform ${
        isHovered ? "relative z-20" : "relative z-10"
      }`}
    >
      <motion.article
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
        animate={{
          scale: isHovered ? 1.055 : isDimmed ? 0.965 : 1,
          y: isHovered ? -8 : 0,
          opacity: isDimmed ? 0.68 : 1,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-2xl border bg-[#181818] transition-all duration-300 ${
          isHovered
            ? "border-[#ff5500]/65 shadow-[0_28px_75px_rgba(255,85,0,0.24)]"
            : "border-white/[0.08] shadow-2xl"
        }`}
      >
        <motion.span
          aria-hidden="true"
          style={{ scaleX: barScaleX }}
          className="absolute left-5 top-0 h-[3px] w-11 origin-left rounded-b-full bg-[#ff5500]"
        />

        <div className="flex items-baseline gap-3 border-b border-white/[0.08] px-5 py-5">
          <span className="font-mono-index text-xs tracking-wider text-white/60">
            {step.index}
          </span>
          <h3 className="font-display text-base tracking-tight text-white transition-colors group-hover:text-[#ff5500] sm:text-lg">
            {step.title}
          </h3>
        </div>

        <div className="flex flex-1 p-3">
          <div className="flex flex-1 flex-col justify-between rounded-xl bg-[#262626] p-5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25 transition-colors group-hover:bg-[#ff5500]" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>

            <div className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
              <AnimatedProcessVisual step={step} />
            </div>

            <p className="text-sm leading-relaxed text-white/90 sm:text-[15px]">
              {step.description}
            </p>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProcessSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.25,
  });

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative bg-[#0d0d0d] lg:h-[220vh]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col justify-center px-5 py-20 sm:px-8 lg:sticky lg:top-0 lg:h-screen lg:px-10 lg:py-0">
        <div className="mb-10 flex flex-col items-center text-center lg:mb-12">
          <div className="mb-4 inline-flex items-center gap-2.5 text-sm font-semibold text-white">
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
            <span>Work Process</span>
          </div>

          <h2 className="font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            FROM VISION TO REALITY
          </h2>
        </div>

        {/* Desktop: starts stepped down, glides gradually to perfectly equal row */}
        <div className="hidden items-stretch gap-5 lg:grid lg:grid-cols-4">
          {processSteps.map((step, idx) => (
            <ProcessCard
              key={step.index}
              step={step}
              index={idx}
              smoothProgress={smoothProgress}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
            />
          ))}
        </div>

        {/* Mobile / Tablet */}
        <div className="grid gap-5 sm:grid-cols-2 lg:hidden">
          {processSteps.map((step, idx) => (
            <motion.article
              key={step.index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#181818] shadow-2xl"
            >
              <span
                aria-hidden="true"
                className="absolute left-5 top-0 h-[3px] w-11 rounded-b-full bg-[#ff5500]"
              />
              <div className="flex items-baseline gap-3 border-b border-white/[0.08] px-5 py-5">
                <span className="font-mono-index text-xs tracking-wider text-white/60">
                  {step.index}
                </span>
                <h3 className="font-display text-base tracking-tight text-white">
                  {step.title}
                </h3>
              </div>
              <div className="flex flex-1 p-3">
                <div className="flex flex-1 flex-col justify-between rounded-xl bg-[#262626] p-5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                  </div>
                  <AnimatedProcessVisual step={step} />
                  <p className="text-sm leading-relaxed text-white/90">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
