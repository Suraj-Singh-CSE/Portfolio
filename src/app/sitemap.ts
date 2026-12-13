import type { MetadataRoute } from "next";
import { projects, caseStudyHref } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Every public page, with full URLs, for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["/", "/about/", ...projects.map((p) => caseStudyHref(p.slug))];
  return pages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
