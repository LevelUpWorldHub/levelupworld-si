import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { SITE_ORIGIN } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_ORIGIN;
  return [
    { url: `${base}/` },
    { url: `${base}/projects` },
    { url: `${base}/about` },
    ...getProjects().map((p) => ({ url: `${base}/projects/${p.slug}` })),
  ];
}
