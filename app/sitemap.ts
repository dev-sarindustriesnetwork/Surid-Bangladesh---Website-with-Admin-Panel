import type { MetadataRoute } from "next";
import { defaultPrograms, defaultProjects, defaultCampaigns, defaultPosts } from "@/lib/db/seed";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://suridbangladesh.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about",
    "/programs",
    "/projects",
    "/campaigns",
    "/impact",
    "/volunteer",
    "/transparency",
    "/news",
    "/donate",
    "/donation-status",
    "/contact",
  ];

  const staticEntries = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === "/" ? "daily" : "weekly") as "daily" | "weekly",
    priority: path === "/" ? 1.0 : 0.8,
  }));

  const dynamicProgramEntries = defaultPrograms.map((p) => ({
    url: `${base}/programs/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const dynamicProjectEntries = defaultProjects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const dynamicCampaignEntries = defaultCampaigns.map((c) => ({
    url: `${base}/campaigns/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const dynamicPostEntries = defaultPosts.map((post) => ({
    url: `${base}/news/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...dynamicProgramEntries,
    ...dynamicProjectEntries,
    ...dynamicCampaignEntries,
    ...dynamicPostEntries,
  ];
}
