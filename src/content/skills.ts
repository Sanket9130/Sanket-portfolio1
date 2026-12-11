export interface SkillCategory {
  id: string;
  label: string;
  /** Strictly verified technologies supplied by Sanket Popat Shelke. */
  items: string[];
  relatedProjectSlugs: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "LANGUAGES",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "Basic Python"],
    relatedProjectSlugs: [
      "guru-sai-suppliers",
      "ayush-security-force",
      "cityride-car-rental",
      "prime-elite",
    ],
  },
  {
    id: "frontend",
    label: "FRONTEND & WEB",
    items: ["Next.js", "HTML", "CSS", "JavaScript", "TypeScript"],
    relatedProjectSlugs: [
      "guru-sai-suppliers",
      "ayush-security-force",
      "cityride-car-rental",
      "prime-elite",
    ],
  },
  {
    id: "android",
    label: "ANDROID",
    items: ["Android Development"],
    relatedProjectSlugs: ["ayush-security-force", "hotel-management-pos"],
  },
  {
    id: "backend",
    label: "DATABASES & BACKEND",
    items: ["MySQL", "PostgreSQL", "Supabase", "Firebase"],
    relatedProjectSlugs: ["ayush-security-force", "hotel-management-pos"],
  },
  {
    id: "cloud-devops",
    label: "CLOUD, DEVOPS & TOOLS",
    items: ["Git", "GitHub", "AWS Fundamentals", "Docker Fundamentals"],
    relatedProjectSlugs: ["guru-sai-suppliers", "ayush-security-force"],
  },
];

export const DISCIPLINES = [
  {
    index: "01",
    cursorTag: "FULL-STACK",
    titleLine1: "FULL STACK",
    titleLine2: "DEVELOPER",
    description:
      "End-to-end application architecture connecting relational databases, backend services, and responsive interfaces into practical software solutions.",
    focusLabel: "NEXT.JS · TYPESCRIPT · POSTGRESQL · SUPABASE",
  },
  {
    index: "02",
    cursorTag: "ANDROID",
    titleLine1: "ANDROID APP",
    titleLine2: "DEVELOPER",
    description:
      "Practical mobile applications engineered for real operational workflows, reliability in the field, and clean device ergonomics.",
    focusLabel: "ANDROID DEVELOPMENT · FIREBASE · MOBILE UX",
  },
  {
    index: "03",
    cursorTag: "WEB",
    titleLine1: "WEB",
    titleLine2: "DEVELOPER",
    description:
      "Fast, accessible commercial websites and interactive booking platforms built with modern web standards and sharp visual hierarchy.",
    focusLabel: "HTML · CSS · JAVASCRIPT · NEXT.JS",
  },
  {
    index: "04",
    cursorTag: "CLOUD & TECH",
    titleLine1: "CREATIVE",
    titleLine2: "TECHNOLOGIST",
    description:
      "Combining editorial interface craft with practical engineering across Cloud Computing and DevOps fundamentals.",
    focusLabel: "AWS FUNDAMENTALS · DOCKER · GIT · GITHUB",
  },
] as const;
