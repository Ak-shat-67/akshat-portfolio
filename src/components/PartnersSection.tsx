"use client";

import { useState } from "react";
import { CornerRightDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface PartnerLogo {
  name: string;
  hoverStyle: React.CSSProperties;
  render: (hovered: boolean) => React.ReactNode;
}

const partnerLogos: PartnerLogo[] = [
  {
    name: "Next.js",
    hoverStyle: {
      borderColor: "rgba(255, 255, 255, 0.7)",
      backgroundColor: "#141414",
      boxShadow: "0 0 32px rgba(255, 255, 255, 0.22)",
    },
    render: (h) => (
      <svg
        viewBox="0 0 140 36"
        className="h-10 w-auto sm:h-12"
        aria-label="Next.js"
      >
        <circle
          cx="18"
          cy="18"
          r="14"
          fill={h ? "#FFFFFF" : "none"}
          stroke="#FFFFFF"
          strokeWidth="2.5"
          style={{ transition: "all 260ms ease" }}
        />
        <path
          d="M13 24V12L25 26"
          fill="none"
          stroke={h ? "#000000" : "#FFFFFF"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: "stroke 260ms ease" }}
        />
        <path
          d="M23 12V19"
          fill="none"
          stroke={h ? "#000000" : "#FFFFFF"}
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ transition: "stroke 260ms ease" }}
        />
        <text
          x="42"
          y="24"
          fontSize="18"
          fontWeight="800"
          letterSpacing="0.04em"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          NEXT.JS
        </text>
      </svg>
    ),
  },
  {
    name: "OpenAI",
    hoverStyle: {
      borderColor: "#10A37F",
      backgroundColor: "#0a221c",
      boxShadow: "0 0 32px rgba(16, 163, 127, 0.45)",
    },
    render: (h) => (
      <svg
        viewBox="0 0 140 36"
        className="h-10 w-auto sm:h-12"
        aria-label="OpenAI"
      >
        <path
          d="M18 6l5 3v6l-5 3-5-3V9l5-3zm8.5 5l5 3v6l-5 3-5-3v-6l5-3zm-17 0l5 3v6l-5 3-5-3v-6l5-3z"
          fill="none"
          stroke={h ? "#10A37F" : "#FFFFFF"}
          strokeWidth="2.2"
          strokeLinejoin="round"
          style={{ transition: "stroke 260ms ease" }}
        />
        <text
          x="40"
          y="24"
          fontSize="18"
          fontWeight="800"
          letterSpacing="0.04em"
          fontFamily="sans-serif"
          fill={h ? "#10A37F" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        >
          OPENAI
        </text>
      </svg>
    ),
  },
  {
    name: "Framer",
    hoverStyle: {
      borderColor: "#0099FF",
      backgroundColor: "#061b30",
      boxShadow: "0 0 32px rgba(0, 153, 255, 0.45)",
    },
    render: (h) => (
      <svg
        viewBox="0 0 140 36"
        className="h-10 w-auto sm:h-12"
        aria-label="Framer"
      >
        <path
          d="M8 6h18v9H17L8 6z"
          fill={h ? "#00AAFF" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <path
          d="M8 15h9l9 9H8v-9z"
          fill={h ? "#0077FF" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <path
          d="M8 24h9v9l-9-9z"
          fill={h ? "#0055FF" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <text
          x="36"
          y="24"
          fontSize="18"
          fontWeight="800"
          letterSpacing="0.04em"
          fontFamily="sans-serif"
          fill={h ? "#00AAFF" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        >
          FRAMER
        </text>
      </svg>
    ),
  },
  {
    name: "Tailwind",
    hoverStyle: {
      borderColor: "#38BDF8",
      backgroundColor: "#07202e",
      boxShadow: "0 0 32px rgba(56, 189, 248, 0.45)",
    },
    render: (h) => (
      <svg
        viewBox="0 0 156 36"
        className="h-10 w-auto sm:h-12"
        aria-label="Tailwind"
      >
        <path
          d="M18 11c-4.5 0-7.3 2.2-8.4 6.6 1.7-2.2 3.6-3 5.9-2.5 1.3.3 2.2 1.2 3.2 2.2 1.6 1.6 3.5 3.5 7.5 3.5 4.5 0 7.3-2.2 8.4-6.6-1.7 2.2-3.6 3-5.9 2.5-1.3-.3-2.2-1.2-3.2-2.2-1.6-1.6-3.5-3.5-7.5-3.5z"
          fill={h ? "#38BDF8" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <text
          x="42"
          y="24"
          fontSize="17"
          fontWeight="800"
          letterSpacing="0.05em"
          fontFamily="sans-serif"
          fill={h ? "#38BDF8" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        >
          TAILWIND
        </text>
      </svg>
    ),
  },
  {
    name: "Figma",
    hoverStyle: {
      borderColor: "#A259FF",
      backgroundColor: "#1d122b",
      boxShadow: "0 0 32px rgba(162, 89, 255, 0.42)",
    },
    render: (h) => (
      <svg
        viewBox="0 0 128 36"
        className="h-10 w-auto sm:h-12"
        aria-label="Figma"
      >
        <circle
          cx="15"
          cy="11"
          r="4.5"
          fill={h ? "#F24E1E" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <circle
          cx="24"
          cy="11"
          r="4.5"
          fill={h ? "#FF7262" : "none"}
          stroke={h ? "#FF7262" : "#FFFFFF"}
          strokeWidth="2.2"
          style={{ transition: "all 260ms ease" }}
        />
        <circle
          cx="15"
          cy="20"
          r="4.5"
          fill={h ? "#A259FF" : "none"}
          stroke={h ? "#A259FF" : "#FFFFFF"}
          strokeWidth="2.2"
          style={{ transition: "all 260ms ease" }}
        />
        <circle
          cx="24"
          cy="20"
          r="4.5"
          fill={h ? "#1ABCFE" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <circle
          cx="15"
          cy="29"
          r="4.5"
          fill={h ? "#0ACF83" : "#FFFFFF"}
          style={{ transition: "fill 260ms ease" }}
        />
        <text
          x="38"
          y="24"
          fontSize="18"
          fontWeight="800"
          letterSpacing="0.05em"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          FIGMA
        </text>
      </svg>
    ),
  },
  {
    name: "Vercel",
    hoverStyle: {
      borderColor: "rgba(255, 255, 255, 0.85)",
      backgroundColor: "#0a0a0a",
      boxShadow: "0 0 32px rgba(255, 255, 255, 0.28)",
    },
    render: (h) => (
      <svg
        viewBox="0 0 132 36"
        className="h-10 w-auto sm:h-12"
        aria-label="Vercel"
      >
        <polygon
          points="18,7 31,29 5,29"
          fill="#FFFFFF"
          style={{
            filter: h ? "drop-shadow(0 0 8px rgba(255,255,255,0.85))" : "none",
            transition: "filter 260ms ease",
          }}
        />
        <text
          x="40"
          y="24"
          fontSize="18"
          fontWeight="800"
          letterSpacing="0.06em"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          VERCEL
        </text>
      </svg>
    ),
  },
];

export function PartnersSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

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

      {/* Seamless infinite marquee carousel — explicit React hover state for 100% reliable brand colors */}
      <div className="partners-mask w-full overflow-hidden">
        <div className="animate-partners-marquee gap-4 px-2">
          {[...partnerLogos, ...partnerLogos].map((partner, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={`${partner.name}-${idx}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={isHovered ? partner.hoverStyle : undefined}
                className="flex h-[148px] w-[240px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.06] bg-[#1a1a1a] transition-all duration-300 sm:h-[172px] sm:w-[290px]"
              >
                <div
                  className="transition-transform duration-300"
                  style={{
                    transform: isHovered ? "scale(1.08)" : "scale(1)",
                    opacity: isHovered ? 1 : 0.9,
                  }}
                >
                  {partner.render(isHovered)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
