import type { MetadataRoute } from "next";
import { exercises } from "@/data/exercises";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    ...exercises.map((exercise) => ({
      url: `${siteUrl}/exercises/${exercise.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
