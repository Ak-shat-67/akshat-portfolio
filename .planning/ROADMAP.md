# Roadmap — Akshat Pradhan Portfolio (v1)

## Phase 1: Foundation & Design System
**Goal:** Scaffold the Next.js + TypeScript + Tailwind CSS + Framer Motion project, configure dark editorial design tokens, typography (`next/font`), centralized data files (`src/data/site.ts`, `src/data/projects.ts`), and the sticky Navigation + Footer shell.
- Scaffold Next.js App Router project in workspace root
- Configure Tailwind theme tokens (dark ground, surface, borders, ink, subtle accent)
- Set up `next/font/google` (bold display sans + clean body + monospace index font)
- Author centralized data modules with Akshat Pradhan's profile, services, process, and 4 realistic AI & Web Design sample projects
- Build sticky Header (with mobile menu drawer) and base Footer

**Requirements covered:** FR-01, NFR-01, NFR-04

## Phase 2: Landing Page Core Sections
**Goal:** Build the full Portvio-inspired homepage editorial flow tailored to Akshat Pradhan's AI & Website Designing expertise.
- Hero section with bold display typography, CTAs, status badge, and subtle scroll cue
- About / Introduction editorial section with key highlights & skills strip
- Services & Expertise section
- Process section (`//01.` – `//04.`)
- High-contrast closing Contact / CTA section with validated form + copy-email action

**Requirements covered:** FR-02, FR-03, FR-05, FR-06, FR-07

## Phase 3: Selected Work, Case Studies & Visual Assets
**Goal:** Deliver the interactive Selected Work showcase with category filtering and dedicated static `/work/[slug]` case study pages with crisp visuals.
- Create/source cohesive visual artwork/mockups for the 4 sample projects
- Build filterable Selected Work grid (`All`, `AI`, `Web Design`) with rich hover states
- Build `/work/[slug]` case study template with `generateStaticParams` and next-project navigation
- Wire homepage links and project cards seamlessly

**Requirements covered:** FR-04, NFR-01

## Phase 4: Motion Polish, Accessibility & Verification
**Goal:** Elevate the portfolio with smooth, accessible Framer Motion choreography, verify responsiveness and build health, and prepare a clean handoff.
- Add scroll-reveal choreography, subtle stagger animations, and `MotionConfig reducedMotion="user"`
- Audit contrast, focus states, semantic landmarks, and metadata (SEO / Open Graph)
- Run `npm run lint` and `npm run build` cleanly
- Document quick customization guide in `README.md` (how to swap name/email/projects/socials)

**Requirements covered:** NFR-01, NFR-02, NFR-03, NFR-04
