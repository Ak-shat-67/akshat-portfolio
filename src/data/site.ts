export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface HeroSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
  tagline: string;
}

export const siteConfig = {
  name: "Akshat Pradhan",
  brandUpper: "AKSHAT",
  monogram: "A",
  role: "AI & Web Designer",
  qualification: "Graduate",
  availability: "AVAILABLE FOR WORK",
  locationShort: "India",
  timezone: "Asia/Kolkata",
  location: "India · Remote Worldwide",
  // Replace with your real email address when ready
  email: "hello@akshatpradhan.dev",
  emailIsPlaceholder: true,

  meta: {
    title: "AKSHAT® — AI & Web Designer",
    description:
      "Akshat Pradhan — Graduate with hands-on experience in AI and modern website designing. Building better digital experiences through design & AI.",
  },

  nav: [
    { label: "Home", href: "/#top" },
    { label: "About", href: "/#about" },
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavLink[],

  hero: {
    wordmark: "AKSHAT",
    tagline:
      "Designing Modern Websites & Smarter Experiences With AI.",
    primaryCta: { label: "View Work", href: "/#work" },
    secondaryCta: { label: "Let's Talk", href: "/#contact" },
    slides: [
      {
        id: "01",
        label: "Portrait",
        image: "/images/hero-1.jpg",
        alt: "Akshat Pradhan side-profile silhouette backlit in fiery orange and deep red",
        tagline:
          "Designing Modern Websites & Smarter Experiences With AI.",
      },
      {
        id: "02",
        label: "Studio",
        image: "/images/hero-2.jpg",
        alt: "Editorial portrait bathed in warm orange studio backlight",
        tagline:
          "Graduate Blending Creative Web Design With Applied AI.",
      },
      {
        id: "03",
        label: "AI Craft",
        image: "/images/hero-3.jpg",
        alt: "Sculptural futuristic form illuminated by fiery vermilion rim light",
        tagline:
          "From Sharp Visual Systems To AI-Powered Digital Products.",
      },
    ] satisfies HeroSlide[],
  },

  about: {
    eyebrow: "// ABOUT",
    headline: "Combining AI fluency with bold, intentional web design.",
    body: "I'm Akshat Pradhan, a graduate passionate about building modern websites and practical AI-driven workflows. I focus on turning ideas into clean, responsive, and high-impact interfaces that command attention and feel effortless to use.",
    highlights: [
      { value: "Graduate", label: "Academic Qualification" },
      { value: "AI + Web Design", label: "Core Specialization" },
      { value: "Modern Stack", label: "Next.js, Tailwind & AI Tooling" },
    ],
    skills: [
      "Website Design",
      "UI/UX Systems",
      "Applied AI Workflows",
      "Prompt Engineering",
      "Next.js & React",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Design",
    ],
  },

  services: {
    eyebrow: "// SERVICES",
    headline: "Focused capabilities for modern digital products.",
    items: [
      {
        index: "//01",
        title: "Website Design & UI/UX",
        description:
          "Clean, responsive layouts, editorial typography, and conversion-first interfaces tailored to your brand.",
        tags: ["Landing Pages", "Portfolios", "Design Systems"],
      },
      {
        index: "//02",
        title: "AI Workflow & Integration",
        description:
          "Practical AI tools, prompt systems, and smart automation embedded into everyday web products.",
        tags: ["LLM Workflows", "Automation", "Prompt Design"],
      },
      {
        index: "//03",
        title: "Frontend Development",
        description:
          "Fast, accessible websites built with Next.js, React, Tailwind CSS, and smooth Framer Motion interactions.",
        tags: ["Next.js", "TypeScript", "Motion"],
      },
      {
        index: "//04",
        title: "AI-Enhanced Web Experiences",
        description:
          "Smart forms, interactive assistants, and content workflows tailored to real user needs.",
        tags: ["AI Assistants", "Smart UX", "Prototyping"],
      },
    ] satisfies ServiceItem[],
  },

  process: {
    eyebrow: "// PROCESS",
    headline: "From vision to reality.",
    steps: [
      {
        index: "//01.",
        title: "Discovery & Strategy",
        description:
          "Clarify goals, audience, and where AI adds real value before touching a single pixel.",
      },
      {
        index: "//02.",
        title: "Wireframe & Design",
        description:
          "Shape layout, typography, and interactions with editorial precision and visual clarity.",
      },
      {
        index: "//03.",
        title: "AI & Web Build",
        description:
          "Develop responsive interfaces and integrate practical, reliable AI workflows.",
      },
      {
        index: "//04.",
        title: "Launch & Support",
        description:
          "Test across devices, deploy cleanly, and iterate based on real user feedback.",
      },
    ] satisfies ProcessStep[],
  },

  contact: {
    eyebrow: "// CONTACT",
    headline: "Let's work together.",
    subcopy:
      "Have a website idea, AI project, or role in mind? Reach out and let's build something unforgettable.",
  },

  // Replace these placeholder URLs with your real profiles when ready
  socials: [
    { label: "GitHub", href: "https://github.com", handle: "@akshatpradhan" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "in/akshatpradhan" },
    { label: "X / Twitter", href: "https://x.com", handle: "@akshatpradhan" },
  ] satisfies SocialLink[],

  copyright: "© 2026 Akshat Pradhan. All rights reserved.",
};
