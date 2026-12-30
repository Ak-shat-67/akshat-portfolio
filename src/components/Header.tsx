"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/BrandLogo";
import { RollingText } from "@/components/RollingText";
import { SocialTooltipButtons } from "@/components/SocialTooltipButtons";

const drawerLinks = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: siteConfig.timezone,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(new Date().toLocaleTimeString("en-US"));
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? "border-b border-white/15 bg-background/80 backdrop-blur-md"
          : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex h-18 w-full items-start justify-between px-5 pt-4 sm:px-8 lg:px-10">
          {/* Left: Brand badge + Location / Live Clock + Email */}
          <div className="flex items-start gap-8 md:gap-14 lg:gap-20">
            <Link
              href="/#top"
              className="group transition-opacity hover:opacity-90"
            >
              <BrandLogo />
            </Link>

            {/* Live location + ticking clock */}
            <div className="hidden flex-col leading-tight text-white/95 sm:flex">
              <span className="text-xs font-medium tracking-wide">
                {siteConfig.locationShort}
              </span>
              <span className="mt-0.5 font-mono-index text-xs tabular-nums text-white/85">
                {time || "--:--:--"}
              </span>
            </div>

            {/* Email bullet with exact Portvio staggered per-letter roll */}
            <a
              href={`mailto:${siteConfig.email}`}
              className="group hidden items-center gap-2 text-xs font-medium text-white md:inline-flex"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                aria-hidden="true"
              />
              <RollingText text={siteConfig.email} staggerMs={14} />
            </a>
          </div>

          {/* Right: Minimal Menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="side-menu-drawer"
            aria-label="Open menu"
            className="group inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
          >
            <span
              className="flex flex-col items-end gap-[5px]"
              aria-hidden="true"
            >
              <span className="block h-[2px] w-6 bg-white transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span className="block h-[2px] w-6 bg-white" />
              <span className="block h-[2px] w-4 bg-white transition-all duration-200 group-hover:w-6" />
            </span>
            <span className="tracking-tight">
              <RollingText text="Menu" staggerMs={20} />
            </span>
          </button>
        </div>
      </header>

      {/* Right-side Portvio dark drawer + dimmed blurred backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop showing blurred fiery hero on the left */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-[58] bg-black/45 backdrop-blur-[3px]"
            />

            {/* Slide-in dark right panel */}
            <motion.aside
              id="side-menu-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-[460px] flex-col justify-between border-l border-white/[0.08] bg-[#0a0a0a] px-8 py-7 shadow-2xl sm:max-w-[500px] sm:px-10 sm:py-8"
            >
              {/* Top-right minimal close button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="group cursor-pointer p-1 text-white/90 transition-colors hover:text-[#ff5500]"
                >
                  <X
                    className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Bold stacked links with vertical rolling text hover */}
              <nav
                aria-label="Drawer navigation"
                className="my-auto flex flex-col gap-1.5"
              >
                {drawerLinks.map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.055,
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group block font-display text-[2.75rem] leading-[1.06] tracking-tight text-white sm:text-[3.25rem]"
                    >
                      <RollingText
                        text={item.label}
                        staggerMs={18}
                        hoverClassName="text-[#ff5500]"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom 2-column Contact / Socials grid matching screenshot */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-8 pt-6"
              >
                <div>
                  <p className="mb-3 text-xs font-medium text-white/50">
                    Contact
                  </p>
                  <div className="flex flex-col gap-1.5 text-sm font-medium text-white">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="transition-colors hover:text-[#ff5500]"
                    >
                      {siteConfig.email}
                    </a>
                    <span className="text-white/85">{siteConfig.locationShort}</span>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-medium text-white/50">
                    Socials
                  </p>
                  <div className="pt-2">
                    <SocialTooltipButtons compact />
                  </div>
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
