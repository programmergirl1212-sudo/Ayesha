export type ProjectCategory = "Full-Stack" | "Frontend" | "Systems";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  techStack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  repoUrl?: string;
  gradient: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const portfolioData = {
  profile: {
    name: "Ayesha",
    initials: "AY",
    role: "Full-Stack Engineer & UI Architect",
    location: "Remote-friendly",
    availability: "Open to select projects & roles",
    email: "ayesha@example.com",
    headline: "Designing and engineering fast, resilient web products.",
    bio: "I build end-to-end TypeScript applications with Next.js, React, and modern cloud infrastructure—combining crisp interaction design with maintainable systems architecture.",
    stats: [
      { label: "Years Experience", value: "5+" },
      { label: "Production Launches", value: "24" },
      { label: "Lighthouse Score", value: "99/100" },
    ],
  },
  navigation: [
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com",
      handle: "github.com/ayesha",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      handle: "linkedin.com/in/ayesha",
    },
    {
      label: "X / Twitter",
      href: "https://x.com",
      handle: "@ayesha_dev",
    },
  ] satisfies SocialLink[],
  projects: [
    {
      slug: "pulseboard-analytics",
      title: "PulseBoard Analytics",
      tagline: "Real-time telemetry & product analytics dashboard for SaaS teams.",
      description:
        "A high-throughput analytics workspace built with Next.js App Router, streaming server components, and edge caching. Supports live funnel inspection, cohort retention tables, and sub-second query filtering across millions of events.",
      category: "Full-Stack",
      year: "2026",
      featured: true,
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Redis"],
      highlights: [
        "Reduced p95 dashboard load latency from 2.4s to 280ms using incremental static regeneration and Redis query caching.",
        "Implemented accessible keyboard-first command palette and shareable URL filter state.",
        "Designed modular chart primitives with zero external charting bloat.",
      ],
      metrics: [
        { label: "P95 Latency", value: "280ms" },
        { label: "Active Teams", value: "1,200+" },
        { label: "Uptime", value: "99.98%" },
      ],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      gradient: "from-indigo-500/20 via-sky-500/10 to-transparent",
    },
    {
      slug: "studio-ui-kit",
      title: "Atelier Design System",
      tagline: "Accessible multi-brand React component library & token pipeline.",
      description:
        "An enterprise component architecture powering four web applications. Built around WAI-ARIA primitives, automated visual regression checks, and CSS variable theming with zero runtime CSS-in-JS overhead.",
      category: "Frontend",
      year: "2025",
      featured: true,
      techStack: ["React 19", "TypeScript", "Tailwind CSS", "Radix Primitives", "Playwright"],
      highlights: [
        "Delivered 42 WCAG AA compliant components with complete keyboard navigation and screen-reader announcements.",
        "Cut CSS bundle size by 54% after migrating from runtime styling to design-token Tailwind utilities.",
        "Authored interactive documentation and live playground stories for 18 product engineers.",
      ],
      metrics: [
        { label: "Components", value: "42" },
        { label: "Bundle Reduction", value: "-54%" },
        { label: "A11y Audit", value: "100%" },
      ],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    },
    {
      slug: "deployflow-cli",
      title: "DeployFlow Edge Runner",
      tagline: "Zero-config preview environment orchestrator for monorepos.",
      description:
        "A lightweight deployment control plane and CLI that provisions isolated preview environments per pull request, complete with webhook status checks, log streaming, and automatic teardown.",
      category: "Systems",
      year: "2025",
      featured: false,
      techStack: ["Node.js", "TypeScript", "Docker", "Next.js", "GitHub Actions"],
      highlights: [
        "Automated ephemeral preview URLs for 30+ daily pull requests with sub-90-second cold builds.",
        "Built a real-time Server-Sent Events log viewer in Next.js with virtualized scrolling.",
        "Eliminated idle staging costs by scheduling container hibernation after inactivity.",
      ],
      metrics: [
        { label: "Build Time", value: "78s" },
        { label: "Cost Savings", value: "62%" },
        { label: "Daily Previews", value: "30+" },
      ],
      repoUrl: "https://github.com",
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    },
    {
      slug: "quill-collab-notes",
      title: "Quill Markdown Workspace",
      tagline: "Local-first collaborative notes & technical knowledge base.",
      description:
        "A distraction-free writing and documentation app featuring instant full-text search, bidirectional page links, keyboard-driven navigation, and conflict-free sync across devices.",
      category: "Full-Stack",
      year: "2024",
      featured: false,
      techStack: ["Next.js", "TypeScript", "IndexedDB", "WebSockets", "Tailwind CSS"],
      highlights: [
        "Built optimistic local-first persistence with IndexedDB and background WebSocket reconciliation.",
        "Added slash-command blocks, code syntax highlighting, and instant static export.",
      ],
      metrics: [
        { label: "Search Speed", value: "<12ms" },
        { label: "Offline Support", value: "100%" },
        { label: "Stars", value: "840+" },
      ],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
      gradient: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    },
  ] satisfies Project[],
  experience: [
    {
      role: "Senior Frontend & Full-Stack Engineer",
      company: "Northstar Cloud",
      period: "2024 — Present",
      location: "San Francisco, CA",
      summary:
        "Leading architecture for the customer analytics portal and core Next.js web platform.",
      achievements: [
        "Migrated legacy SPA routes to Next.js App Router, improving Core Web Vitals LCP by 48%.",
        "Partnered with design and backend teams to ship real-time usage billing and alerting workflows.",
        "Mentored 4 engineers through architecture reviews, testing standards, and performance profiling.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Verve Digital Studio",
      period: "2022 — 2024",
      location: "Remote",
      summary:
        "Built high-conversion web applications, e-commerce storefronts, and interactive product experiences.",
      achievements: [
        "Delivered 12+ client launches using Next.js, TypeScript, headless CMS platforms, and Stripe.",
        "Standardized CI checks with Playwright smoke tests and automated Lighthouse budgets.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "PixelCraft Labs",
      period: "2021 — 2022",
      location: "Austin, TX",
      summary:
        "Developed responsive UI components, data visualizations, and internal tooling.",
      achievements: [
        "Rebuilt the customer onboarding flow, increasing trial-to-paid activation by 19%.",
        "Created reusable form validation and accessible modal patterns adopted across 3 squads.",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      category: "Frontend & UI",
      items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Accessibility (WCAG)"],
    },
    {
      category: "Backend & Data",
      items: ["Node.js", "REST & GraphQL APIs", "PostgreSQL", "Prisma / Drizzle", "Redis", "Auth & Sessions"],
    },
    {
      category: "Tooling & Cloud",
      items: ["Git & GitHub Actions", "Docker", "Vercel", "Playwright", "Vitest", "Performance Profiling"],
    },
  ] satisfies SkillGroup[],
};
