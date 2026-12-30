# Akshat Pradhan — Portfolio Website

## Overview
A dark, minimal, editorial portfolio website for **Akshat Pradhan** — a Graduate with experience in **AI** and **Website Designing** — inspired by the bold typographic structure and pacing of [portvio.framer.website](https://portvio.framer.website/).

## Vision
Present Akshat Pradhan as a modern builder combining AI fluency with sharp, conversion-focused website design. Visitors (recruiters, freelance clients, collaborators) should immediately grasp who he is, what he builds, how he works, and how to get in touch.

## Target Audience
- Recruiters & hiring managers looking for AI-capable web designers/developers
- Freelance clients & startups needing modern websites or AI-integrated web experiences
- Peers and collaborators exploring Akshat's work

## Owner Profile
- **Name:** Akshat Pradhan
- **Qualification:** Graduate
- **Focus Areas:** Artificial Intelligence & Website Designing
- **Reference:** https://portvio.framer.website/

## Tech Stack & Decisions
- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS (dark minimal editorial tokens with a subtle accent)
- **Motion:** Framer Motion (scroll reveals, subtle parallax/stagger, smooth hover states, `prefers-reduced-motion` aware)
- **Data Architecture:** Centralized TypeScript data files (`src/data/site.ts`, `src/data/projects.ts`) so Akshat can swap bio, sample projects, social links, and contact email without editing components.
- **Content Strategy (v1):** Realistic AI & Web Design sample projects and copy clearly marked/structured for easy replacement.

## Aesthetic Direction (Inspired by Portvio)
- Dark minimal background with high-contrast off-white typography and muted secondary text
- Bold editorial display typography paired with clean sans-serif body and monospace indices (`//01.`, `//02.`, etc.)
- Generous vertical whitespace, crisp hairline borders, subtle accent highlights
- Responsive across desktop, tablet, and mobile with a clean mobile navigation drawer

## Out of Scope (v1)
- Headless CMS / database backend (file-based data layer keeps it fast and zero-cost to host)
- User authentication / admin dashboard
- Live payment or booking engine
- Automated email server (contact CTA uses a polished form UI with client-side validation + direct `mailto:` / copy-email fallback)

## Success Criteria
1. Clean `next build` with zero TypeScript or ESLint errors.
2. Every section mirrors Portvio's editorial pacing and is tailored to Akshat Pradhan's AI & Website Designing profile.
3. Dedicated project case-study pages (`/work/[slug]`) work cleanly for all sample projects.
4. Fully responsive with smooth, accessible Framer Motion transitions and `prefers-reduced-motion` support.
5. Easy-to-edit centralized data files for updating name, bio, projects, links, and email.
