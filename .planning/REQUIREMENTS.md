# Requirements — v1

## Functional Requirements

### FR-01: Navigation & Layout Shell
- Sticky minimalist header with brand mark (`Akshat Pradhan` / monogram), links (`Work`, `About`, `Services`, `Process`), and primary CTA (`Let's Talk`).
- Responsive mobile navigation drawer with accessible open/close controls.
- Consistent dark editorial surface, hairline dividers, and smooth anchor scrolling.

### FR-02: Hero Section
- Bold display headline positioning Akshat Pradhan in **AI & Website Designing**.
- Concise subheading highlighting his Graduate background and hands-on focus.
- Primary CTA (`View Work`) and secondary CTA (`Let's Talk`).
- Subtle availability indicator / status badge and scroll cue.

### FR-03: About & Capabilities Snapshot
- Editorial narrative introducing Akshat Pradhan (Graduate, AI & Website Designing).
- Key highlight metrics / quick facts (e.g., qualification, focus areas, tools/stack).
- Clean two-column rhythm matching Portvio's editorial balance.

### FR-04: Selected Work Grid & Case Study Pages
- Featured grid of 4 realistic sample projects spanning **AI** and **Website Designing** (large visual placeholders/generated artwork, category tags, year, concise summary).
- Category filter tabs (`All`, `AI`, `Web Design`) with smooth transitions.
- Dedicated dynamic route `/work/[slug]` for each project showing overview, challenge, approach, deliverables/stack, outcomes, and next-project navigation.
- Data stored in `src/data/projects.ts` for effortless editing.

### FR-05: Services / Expertise Section
- Structured multi-column/stacked layout detailing core offerings tailored to Akshat:
  - AI Workflow & Tooling Integration
  - Modern Website Design & UI/UX
  - Responsive Frontend Development
  - AI-Enhanced Web Experiences (chatbots, smart forms, content workflows)

### FR-06: Process Timeline (`//01.` – `//04.`)
- Portvio-inspired numbered workflow sequence:
  - `//01.` Discovery & Strategy
  - `//02.` Wireframe & Design
  - `//03.` AI & Web Build
  - `//04.` Launch & Support

### FR-07: Footer & Contact Section
- High-contrast closing CTA band (`Let's work together`).
- Interactive contact form with client-side validation + direct email copy button / `mailto:` link.
- Social links (GitHub, LinkedIn, X/Twitter — configurable in `src/data/site.ts`) and copyright notice.

## Non-Functional Requirements

### NFR-01: Performance & Build Health
- Next.js App Router static generation (`generateStaticParams` for `/work/[slug]`).
- Optimized fonts via `next/font/google`.
- Clean `npm run build` with zero errors.

### NFR-02: Motion & Accessibility
- Framer Motion entrance/scroll reveals respecting `prefers-reduced-motion`.
- Semantic HTML landmarks, proper heading hierarchy, keyboard focus styles, and WCAG-friendly contrast on dark surfaces.

### NFR-03: Responsiveness
- Tested layout rhythm across mobile (`375px`), tablet (`768px`), and desktop (`1280px`–`1440px+`).

### NFR-04: Maintainability
- All editable personal info, links, services, process steps, and projects live cleanly in `src/data/`.
