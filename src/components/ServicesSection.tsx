"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface AccordionService {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

const accordionServices: AccordionService[] = [
  {
    index: "01.",
    title: "WEBSITE DESIGN",
    description:
      "Our Website Design service helps you build a distinctive, fast, and conversion-focused presence that commands attention across every screen.",
    deliverables: [
      "Editorial Landing Pages",
      "Responsive UI/UX",
      "Design Systems",
      "Portfolio Experiences",
    ],
    image: "/images/hero-1.jpg",
    imageAlt: "Fiery silhouette representing website design and UI/UX",
  },
  {
    index: "02.",
    title: "AI WORKFLOWS",
    description:
      "Practical AI systems, prompt architectures, and smart automation tailored to speed up your content, design, and product operations.",
    deliverables: [
      "Prompt Engineering",
      "LLM Integrations",
      "Workflow Automation",
      "Custom AI Tooling",
    ],
    image: "/images/hero-2.jpg",
    imageAlt: "Studio portrait representing AI workflows and automation",
  },
  {
    index: "03.",
    title: "FRONTEND BUILD",
    description:
      "Clean, accessible production websites built with Next.js, TypeScript, Tailwind CSS, and fluid Framer Motion choreography.",
    deliverables: [
      "Next.js & React",
      "Scroll Animations",
      "Performance Tuning",
      "Clean Architecture",
    ],
    image: "/images/hero-3.jpg",
    imageAlt: "Sculptural obsidian glass form on fiery vermilion backdrop",
  },
  {
    index: "04.",
    title: "AI EXPERIENCES",
    description:
      "Interactive assistants, smart intake forms, and AI-enhanced user journeys that make complex digital tools feel effortless.",
    deliverables: [
      "AI Assistants",
      "Smart Intake Forms",
      "Content Pipelines",
      "Interactive Prototypes",
    ],
    image: "/images/about-ai.jpg",
    imageAlt: "Futuristic glowing orange visor portrait representing AI experiences",
  },
];

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function toggleRow(idx: number) {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  }

  return (
    <section id="services" className="bg-[#0d0d0d] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top header row matching Portvio */}
        <Reveal className="mb-12 grid items-start gap-6 sm:grid-cols-12 lg:mb-16">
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
              <span>Services</span>
            </div>
          </div>

          <div className="sm:col-span-6">
            <h2 className="font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-4xl lg:text-5xl">
              STRATEGIC
              <br />
              CREATIVE SERVICES
            </h2>
          </div>

          <div className="sm:col-span-3 sm:text-right">
            <span className="text-sm font-medium text-white/80">
              {accordionServices.length} Services
            </span>
          </div>
        </Reveal>

        {/* Stacked animated accordion rows */}
        <div className="flex flex-col gap-4">
          {accordionServices.map((service, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.article
                key={service.index}
                layout
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-white/15 bg-[#1b1b1b]"
                    : "border-white/[0.08] bg-[#121212] hover:border-white/20 hover:bg-[#171717]"
                }`}
              >
                {/* Header trigger row */}
                <button
                  type="button"
                  onClick={() => toggleRow(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-7 text-left sm:px-9 sm:py-8"
                >
                  <div className="flex items-baseline gap-8 sm:gap-14">
                    <span className="font-display text-lg text-white/95 sm:text-2xl">
                      {service.index}
                    </span>
                    <h3 className="font-display text-xl uppercase tracking-tight text-white sm:text-2xl lg:text-[1.75rem]">
                      {service.title}
                    </h3>
                  </div>

                  {/* Animated circular + / x toggle button */}
                  <motion.span
                    animate={{
                      rotate: isOpen ? 45 : 0,
                      backgroundColor: isOpen ? "#333333" : "#ff5500",
                    }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-lg sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <Plus className="h-6 w-6 stroke-[2.2]" />
                  </motion.span>
                </button>

                {/* Expandable content panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.28, delay: 0.06 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid items-end gap-8 px-6 pb-8 pt-2 sm:grid-cols-12 sm:px-9 sm:pb-10">
                        {/* Description aligned under title */}
                        <div className="sm:col-span-6 sm:pl-[4.75rem] lg:pl-[5.5rem]">
                          <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                            {service.description}
                          </p>
                        </div>

                        {/* Preview vertical image */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0.94, y: 14 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96, y: 8 }}
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="sm:col-span-3"
                        >
                          <div className="aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] shadow-xl">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              className="h-full w-full object-cover object-center"
                            />
                          </div>
                        </motion.div>

                        {/* Orange-dot deliverable list */}
                        <motion.ul
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 8 }}
                          transition={{
                            duration: 0.38,
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex flex-col gap-3 sm:col-span-3 sm:self-center"
                        >
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-sm font-semibold text-white/95 sm:text-[15px]"
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full bg-[#ff5500]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </motion.ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
