import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { articles } from "@/content/articles";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const top = [
    "",
    "/services",
    "/marketing-os",
    "/workflows",
    "/technology",
    "/industries",
    "/about",
    "/resources",
    "/resources/blog",
    "/contact",
  ];
  const entries = [
    ...top.map((p) => ({ path: p, priority: p === "" ? 1 : p === "/services" || p === "/marketing-os" ? 0.9 : 0.7 })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    ...articles.map((a) => ({ path: `/resources/blog/${a.slug}`, priority: 0.6 })),
  ];
  return entries.map((e) => ({
    url: `${SITE.url}${e.path}`,
    changeFrequency: "monthly",
    priority: e.priority,
  }));
}
