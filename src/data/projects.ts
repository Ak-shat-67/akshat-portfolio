export type ProjectCategory = "AI" | "Web Design";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  client: string;
  role: string;
  image: string;
  hoverImage: string;
  imageAlt: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  outcomes: string[];
  stack: string[];
  accentLabel: string;
  gradient: string;
}

/**
 * Sample AI & Web Design projects for v1.
 * Replace with your real projects, images, and case studies anytime.
 */
export const projects: Project[] = [
  {
    slug: "nova-ai-studio",
    title: "Nova AI Studio",
    category: "Web Design",
    tags: ["WEBSITE", "BRANDING", "AI"],
    year: "2026",
    client: "Concept Studio",
    role: "UI/UX & Frontend",
    image: "/images/about-ai.jpg",
    hoverImage: "/images/hero-3.jpg",
    imageAlt: "Nova AI Studio futuristic orange visor editorial visual",
    summary:
      "An editorial dark-mode marketing site for a generative AI product studio focused on clarity and fast conversion.",
    overview:
      "Nova AI Studio needed a digital home that felt restrained, credible, and bold — cutting through the noisy templates common in AI landing pages.",
    challenge:
      "Communicate complex multi-model AI capabilities in a way that non-technical founders could grasp within ten seconds.",
    approach:
      "Built a fiery editorial layout with bold typographic hierarchy, scroll-choreographed sections, and structured capability matrices.",
    outcomes: [
      "Sub-second perceived page load with static generation",
      "Clear visual funnel from product overview to demo inquiry",
      "Modular design tokens ready for rapid campaign pages",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    accentLabel: "WEB / EDITORIAL",
    gradient: "from-[#3a1200] via-[#121212] to-[#0a0a0a]",
  },
  {
    slug: "promptflow-workspace",
    title: "PromptFlow Workspace",
    category: "AI",
    tags: ["AI WORKFLOW", "PRODUCT", "APP"],
    year: "2026",
    client: "Self-Initiated",
    role: "AI Workflow & Product Design",
    image: "/images/hero-3.jpg",
    hoverImage: "/images/hero-1.jpg",
    imageAlt: "PromptFlow Workspace sculptural obsidian glass visual",
    summary:
      "A structured prompt library and testing interface helping designers and writers standardize AI outputs.",
    overview:
      "PromptFlow organizes reusable prompt templates, tone presets, and evaluation checklists inside a distraction-free workspace.",
    challenge:
      "Teams repeatedly rewrote prompts from scratch, leading to inconsistent brand voice and wasted iteration cycles.",
    approach:
      "Designed variable-driven prompt cards with side-by-side output comparisons, quick copy actions, and category filtering.",
    outcomes: [
      "Cut repetitive prompt setup time during content sprints",
      "Consistent tone across landing page and blog drafts",
      "Clean keyboard-first workflow for fast iteration",
    ],
    stack: ["React", "TypeScript", "AI APIs", "Tailwind CSS"],
    accentLabel: "AI / WORKFLOW",
    gradient: "from-[#2f0f00] via-[#111111] to-[#0a0a0a]",
  },
  {
    slug: "kroma-portfolio-system",
    title: "Kroma Creative",
    category: "Web Design",
    tags: ["WEBSITE", "UI/UX", "MOTION"],
    year: "2025",
    client: "Independent Designer",
    role: "Design & Build",
    image: "/images/hero-1.jpg",
    hoverImage: "/images/hero-2.jpg",
    imageAlt: "Kroma Creative fiery backlit silhouette editorial portrait",
    summary:
      "A minimal, responsive portfolio and case-study system built for high visual impact across desktop and mobile.",
    overview:
      "Kroma Creative showcases visual identity work through oversized imagery, tight monospace metadata, and effortless page navigation.",
    challenge:
      "Keep heavy visual storytelling snappy on mobile networks while preserving crisp typographic rhythm.",
    approach:
      "Paired a scalable CSS token system with reusable case-study templates and accessible scroll-linked motion.",
    outcomes: [
      "Consistent editorial pacing from 375px mobile to 1440px desktop",
      "Single data file drives all project cards and detail routes",
      "High contrast and keyboard-friendly navigation throughout",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    accentLabel: "WEB / PORTFOLIO",
    gradient: "from-[#351000] via-[#121212] to-[#0a0a0a]",
  },
  {
    slug: "briefly-ai-assistant",
    title: "Briefly AI",
    category: "AI",
    tags: ["AI ASSISTANT", "UX", "WEB APP"],
    year: "2025",
    client: "Concept Product",
    role: "AI UX & Prototyping",
    image: "/images/hero-2.jpg",
    hoverImage: "/images/about-ai.jpg",
    imageAlt: "Briefly AI warm orange backlit studio portrait",
    summary:
      "An AI-assisted project brief builder that turns rough client notes into structured website scopes and milestones.",
    overview:
      "Briefly AI guides freelancers and agencies through a quick intake flow and outputs clean, actionable scope summaries.",
    challenge:
      "Early client discovery calls often leave key requirements vague, delaying quotes and wireframing.",
    approach:
      "Combined a conversational multi-step form with structured prompt templates to generate concise goals, deliverables, and timelines.",
    outcomes: [
      "Faster kickoff alignment between clients and designers",
      "Clear separation of must-have features vs. future ideas",
      "Export-ready brief structure formatted for quick review",
    ],
    stack: ["Next.js", "OpenAI / LLM Workflows", "Tailwind CSS", "TypeScript"],
    accentLabel: "AI / ASSISTANT",
    gradient: "from-[#2d0c00] via-[#101010] to-[#0a0a0a]",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const index = projects.findIndex((project) => project.slug === currentSlug);
  return projects[(index + 1) % projects.length];
}
