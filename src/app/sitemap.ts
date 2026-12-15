import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const top = ["", "/services", "/marketing-os", "/workflows", "/technology", "/industries", "/about", "/insights", "/contact"];
  const entries = [
    ...top.map((p) => ({ path: p, priority: p === "" ? 1 : p === "/services" || p === "/marketing-os" ? 0.9 : 0.7 })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
  ];
  return entries.map((e) => ({
    url: `${SITE.url}${e.path}`,
    changeFrequency: "monthly",
    priority: e.priority,
  }));
}
