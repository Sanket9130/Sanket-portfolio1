import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sanketshelke.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PROJECTS.map((project) => ({
      url: `${BASE_URL}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
