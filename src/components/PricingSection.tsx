"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { PortvioButton } from "@/components/PortvioButton";
import switchStyles from "@/components/BillingSwitch.module.css";

const subscriptionFeatures = [
  "Ongoing website & UI/UX design support",
  "Unlimited design & revision requests",
  "Applied AI workflow & prompt assistance",
  "Fast 48-hour average turnaround",
  "Pause or cancel anytime",
];

const projectBaseFeatures = [
  "Complete custom website design & build",
  "Tailored AI integration & smart workflows",
  "Editorial typography & motion choreography",
  "Full responsive QA & launch support",
  "Dedicated milestone schedule",
];

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section
      id="pricing"
      className="border-t border-white/10 bg-[#0d0d0d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header matching Portvio */}
        <Reveal className="mb-12 flex flex-col items-center text-center lg:mb-14">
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
            <span>Pricing</span>
          </div>

          <h2 className="font-display text-3xl uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            COLLABORATION
            <br />
            OPTIONS
          </h2>
        </Reveal>

        {/* Outer unified container split into 2 side-by-side cards */}
        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141414] md:grid md:grid-cols-2">
            {/* Left Card: Subscription */}
            <div className="flex flex-col border-b border-white/[0.08] bg-[#161616] md:border-r md:border-b-0">
              <div className="p-7 sm:p-9">
                <h3 className="font-display text-xl tracking-tight text-white sm:text-2xl">
                  Subscription
                </h3>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/65">
                  Ideal for startups, agencies, and businesses needing ongoing
                  design &amp; AI support.
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-baseline gap-1.5 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={annual ? "annual" : "monthly"}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-3xl tracking-tight text-white sm:text-4xl"
                      >
                        {annual ? "$790" : "$990"}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-mono-index text-xs text-white/45">
                      /mo
                    </span>
                  </div>

                  {/* Monthly / Annually interactive toggle */}
                  <div className="flex items-center gap-2.5 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setAnnual(false)}
                      className={`cursor-pointer transition-colors ${
                        !annual ? "text-white" : "text-white/45 hover:text-white/75"
                      }`}
                    >
                      Monthly
                    </button>

                    <div className={switchStyles.wrapper}>
                      <input
                        type="checkbox"
                        checked={annual}
                        onChange={(e) => setAnnual(e.target.checked)}
                        aria-label="Toggle annual billing"
                        className={switchStyles.input}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setAnnual(true)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 transition-colors ${
                        annual ? "text-white" : "text-white/45 hover:text-white/75"
                      }`}
                    >
                      <span>Annually</span>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono-index text-[10px] font-semibold tracking-wider transition-all duration-300 ${
                          annual
                            ? "border-[#ff5500]/80 bg-[#ff5500]/20 text-[#ff8a4c] shadow-[0_0_12px_rgba(255,85,0,0.45)]"
                            : "border-white/15 bg-white/5 text-white/45"
                        }`}
                      >
                        SAVE 20%
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between border-t border-white/[0.08] p-7 sm:p-9">
                <div>
                  <p className="font-mono-index text-[11px] font-medium uppercase tracking-widest text-white/50">
                    WHAT&apos;S INCLUDED:
                  </p>
                  <ul className="mt-5 flex flex-col gap-3.5">
                    {subscriptionFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <PortvioButton
                    href="/#contact"
                    label="Start a Project"
                    variant="white"
                  />
                </div>
              </div>
            </div>

            {/* Right Card: Project Base */}
            <div className="relative flex flex-col bg-[#1b1b1b]">
              {/* Subtle top orange highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff5500]/80 to-transparent"
              />
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-xl tracking-tight text-white sm:text-2xl">
                    Project Base
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff5500]/50 bg-[#ff5500]/15 px-3 py-1 font-mono-index text-[10px] font-semibold tracking-widest text-[#ff8a4c]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#ff5500]"
                      aria-hidden="true"
                    />
                    MOST POPULAR
                  </span>
                </div>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/65">
                  Perfect for product launches, websites, AI workflows, and
                  focused campaigns.
                </p>

                <div className="mt-9 flex items-baseline">
                  <span className="font-display text-3xl uppercase tracking-tight text-white sm:text-4xl">
                    CUSTOM
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between border-t border-white/[0.08] p-7 sm:p-9">
                <div>
                  <p className="font-mono-index text-[11px] font-medium uppercase tracking-widest text-white/50">
                    WHAT&apos;S INCLUDED:
                  </p>
                  <ul className="mt-5 flex flex-col gap-3.5">
                    {projectBaseFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <PortvioButton
                    href="/#contact"
                    label="Start a Project"
                    variant="orange"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
