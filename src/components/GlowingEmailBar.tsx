/* From Uiverse.io by Lakshay-art — https://uiverse.io/Lakshay-art/curvy-earwig-22 */
"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import styles from "@/components/GlowingEmailBar.module.css";

interface GlowingEmailBarProps {
  email: string;
}

export function GlowingEmailBar({ email }: GlowingEmailBarProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.poda}>
      <div className={styles.glow} />
      <div className={styles.darkBorderBg} />
      <div className={styles.darkBorderBg} />
      <div className={styles.darkBorderBg} />
      <div className={styles.white} />
      <div className={styles.border} />

      <div className={styles.main}>
        <div className={styles.pinkMask} />

        {/* Left mail icon (replaces search icon) */}
        <Mail className={styles.mailIcon} size={18} aria-hidden="true" />

        {/* Clickable mailto email display */}
        <a href={`mailto:${email}`} className={styles.emailLink} title={email}>
          {email}
        </a>

        {/* Rotating conic border + Copy button (replaces filter button) */}
        <div className={styles.copyBorder} />
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Email copied" : "Copy email address"}
          title={copied ? "Copied!" : "Copy email"}
          className={styles.copyBtn}
        >
          {copied ? (
            <Check size={16} color="#dfa2da" aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
