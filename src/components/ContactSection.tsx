"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import styles from "@/components/StackedContactForm.module.css";

interface FormState {
  name: string;
  phone: string;
  email: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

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

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();

    if (!name || !phone || !email) {
      setError("Please fill in your name, phone number, and e-mail.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid e-mail address.");
      return;
    }

    setError(null);
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative min-h-[680px] w-full overflow-hidden border-t border-white/10 bg-[#1a0300] py-20 lg:flex lg:min-h-[780px] lg:items-center lg:py-24"
    >
      {/* Dramatic fiery orange-to-crimson radial gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 45%, #ff6a00 0%, #c82a00 32%, #4a0600 68%, #0d0d0d 100%)",
        }}
      />

      {/* Subtle breathing ambient orange orb */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-24 top-1/4 h-[480px] w-[480px] rounded-full bg-[#ff7700] blur-[120px]"
      />

      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "76px 76px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left: Giant bold kinetic typography + Copy email pill + Live India clock */}
        <Reveal className="flex flex-col items-start lg:col-span-6">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/30 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff8a4c] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff5500]" />
            </span>
            <span className="font-mono-index text-[11px] font-medium tracking-widest text-white/95">
              {siteConfig.availability}
            </span>
          </div>

          <h2
            className="font-display uppercase leading-[0.94] tracking-tight text-white"
            style={{ fontSize: "clamp(2.4rem, 5.2vw, 4.75rem)" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              HAVE AN
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              IDEA?
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 block text-[#ffcfb0]"
            >
              LET&apos;S BUILD{" "}
              <span className="text-white underline decoration-[#ff5500] decoration-4 underline-offset-8">
                IT.
              </span>
            </motion.span>
          </h2>

          {/* Direct email copy pill */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-5 py-3 font-mono-index text-xs font-medium tracking-wide text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-[#0d0d0d] sm:text-sm"
            >
              {siteConfig.email}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0d0d0d]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Live India clock */}
          <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5 font-mono-index text-xs tracking-wider text-white/85">
            <span>{siteConfig.locationShort.toUpperCase()}</span>
            <span className="text-white/40">/</span>
            <span className="tabular-nums">{time || "--:--:--"} IST</span>
          </div>
        </Reveal>

        {/* Right: Frosted glass card housing the 3D isometric stacked form */}
        <Reveal delay={0.1} className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="w-full max-w-[540px] rounded-2xl border border-white/25 bg-white/[0.12] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff5500] text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl uppercase tracking-tight text-white">
                  Inquiry Ready
                </h3>
                <p className="text-sm leading-relaxed text-white/85">
                  Thanks, {form.name}. This static portfolio validates your
                  request client-side — reach me directly at{" "}
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      `Project Inquiry from ${form.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}`
                    )}`}
                    className="font-semibold text-white underline underline-offset-4 hover:text-[#ffaa75]"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", phone: "", email: "" });
                  }}
                  className="mt-2 cursor-pointer rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#0d0d0d]"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm font-medium text-white/95">Contact Us</p>
                <h3 className="font-display mt-1 text-3xl uppercase tracking-tight text-white sm:text-4xl">
                  LET&apos;S TALK
                </h3>

                {/* 3D Isometric Stacked Form from Uiverse.io (MBerkayHamurcu/slimy-quail-55) */}
                <div className="mt-2 flex flex-col items-center">
                  <div className={styles.formWrap}>
                    <form
                      className={styles.stackedForm}
                      onSubmit={handleSubmit}
                      noValidate
                    >
                      <ul className={styles.wrapper}>
                        <li
                          className={`${styles.item} ${styles.item1}`}
                          style={{ "--i": 4 } as CSSProperties}
                        >
                          <input
                            name="name"
                            required
                            placeholder="Name"
                            type="text"
                            value={form.name}
                            onChange={(e) =>
                              setForm({ ...form, name: e.target.value })
                            }
                            className={styles.input}
                          />
                        </li>
                        <li
                          className={`${styles.item} ${styles.item2}`}
                          style={{ "--i": 3 } as CSSProperties}
                        >
                          <input
                            name="phone"
                            required
                            placeholder="Phone number"
                            type="tel"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                            className={styles.input}
                          />
                        </li>
                        <li
                          className={`${styles.item} ${styles.item3}`}
                          style={{ "--i": 2 } as CSSProperties}
                        >
                          <input
                            name="email"
                            required
                            placeholder="E-mail"
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            className={styles.input}
                          />
                        </li>
                        <li
                          className={styles.item}
                          style={{ "--i": 1 } as CSSProperties}
                        >
                          <button type="submit" className={styles.submitBtn}>
                            <span>Submit</span>
                          </button>
                        </li>
                      </ul>
                    </form>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-1 text-xs font-medium text-[#ffcaa3]"
                    >
                      {error}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
