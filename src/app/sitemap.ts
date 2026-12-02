import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://levelupworld.si";
  return [
    { url: `${base}/` },
    { url: `${base}/projects` },
    { url: `${base}/about` },
    ...getProjects().map((p) => ({ url: `${base}/projects/${p.slug}` })),
  ];
}
