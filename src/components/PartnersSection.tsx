"use client";

import { CornerRightDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface PartnerLogo {
  name: string;
  render: () => React.ReactNode;
}

const partnerLogos: PartnerLogo[] = [
  {
    name: "Next.js",
    render: () => (
      <svg viewBox="0 0 140 36" className="h-10 w-auto text-white sm:h-12" fill="currentColor" aria-label="Next.js">
        <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M13 24V12L25 26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 12V19" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="42" y="24" fontSize="18" fontWeight="800" letterSpacing="0.04em" fontFamily="sans-serif">NEXT.JS</text>
      </svg>
    ),
  },
  {
    name: "OpenAI",
    render: () => (
      <svg viewBox="0 0 140 36" className="h-10 w-auto text-white sm:h-12" fill="currentColor" aria-label="OpenAI">
        <path
          d="M18 6l5 3v6l-5 3-5-3V9l5-3zm8.5 5l5 3v6l-5 3-5-3v-6l5-3zm-17 0l5 3v6l-5 3-5-3v-6l5-3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="40" y="24" fontSize="18" fontWeight="800" letterSpacing="0.04em" fontFamily="sans-serif">OPENAI</text>
      </svg>
    ),
  },
  {
    name: "Framer",
    render: () => (
      <svg viewBox="0 0 140 36" className="h-10 w-auto text-white sm:h-12" fill="currentColor" aria-label="Framer">
        <path d="M8 6h18v9H17L8 6zm0 9h9l9 9H8v-9zm0 9h9v9l-9-9z" />
        <text x="36" y="24" fontSize="18" fontWeight="800" letterSpacing="0.04em" fontFamily="sans-serif">FRAMER</text>
      </svg>
    ),
  },
  {
    name: "Tailwind",
    render: () => (
      <svg viewBox="0 0 156 36" className="h-10 w-auto text-white sm:h-12" fill="currentColor" aria-label="Tailwind">
        <path d="M18 11c-4.5 0-7.3 2.2-8.4 6.6 1.7-2.2 3.6-3 5.9-2.5 1.3.3 2.2 1.2 3.2 2.2 1.6 1.6 3.5 3.5 7.5 3.5 4.5 0 7.3-2.2 8.4-6.6-1.7 2.2-3.6 3-5.9 2.5-1.3-.3-2.2-1.2-3.2-2.2-1.6-1.6-3.5-3.5-7.5-3.5z" />
        <text x="42" y="24" fontSize="17" fontWeight="800" letterSpacing="0.05em" fontFamily="sans-serif">TAILWIND</text>
      </svg>
    ),
  },
  {
    name: "Figma",
    render: () => (
      <svg viewBox="0 0 128 36" className="h-10 w-auto text-white sm:h-12" fill="currentColor" aria-label="Figma">
        <circle cx="15" cy="11" r="4.5" />
        <circle cx="24" cy="11" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="15" cy="20" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="24" cy="20" r="4.5" />
        <circle cx="15" cy="29" r="4.5" />
        <text x="38" y="24" fontSize="18" fontWeight="800" letterSpacing="0.05em" fontFamily="sans-serif">FIGMA</text>
      </svg>
    ),
  },
  {
    name: "Vercel",
    render: () => (
      <svg viewBox="0 0 132 36" className="h-10 w-auto text-white sm:h-12" fill="currentColor" aria-label="Vercel">
        <polygon points="18,7 31,29 5,29" />
        <text x="40" y="24" fontSize="18" fontWeight="800" letterSpacing="0.06em" fontFamily="sans-serif">VERCEL</text>
      </svg>
    ),
  },
];

export function PartnersSection() {
  return (
    <section
      id="partners"
      className="overflow-hidden bg-[#0d0d0d] py-16 lg:py-24"
      aria-label="Tools and AI Stack"
    >
      {/* Top header row matching Portvio Valuable Partners */}
      <Reveal className="mx-auto mb-10 flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-white sm:text-base">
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
          <span>Tools &amp; AI Stack</span>
        </div>

        <p className="hidden text-sm font-medium text-white/90 sm:block">
          Built With Modern Platforms!
        </p>

        <CornerRightDown
          className="h-4 w-4 shrink-0 text-white/80"
          aria-hidden="true"
        />
      </Reveal>

      {/* Seamless infinite marquee carousel with faded left & right edges */}
      <div className="partners-mask w-full overflow-hidden">
        <div className="animate-partners-marquee gap-4 px-2">
          {[...partnerLogos, ...partnerLogos].map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="group flex h-[148px] w-[240px] shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-[#1a1a1a] transition-colors duration-300 hover:border-white/20 hover:bg-[#222222] sm:h-[172px] sm:w-[290px]"
            >
              <div className="opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
                {partner.render()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
