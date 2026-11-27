import type { MetadataRoute } from "next";
import { getBlogPosts, getCourses, getServices } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://serenia.in";
  const now = new Date();

  const staticRoutes = [
    "",
    "/sessions",
    "/about",
    "/book",
    "/courses",
    "/blog",
    "/gallery",
    "/stories",
    "/faq",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
    "/legal/refund-policy",
    "/legal/health-disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = getServices().map((s) => ({
    url: `${baseUrl}/sessions/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const courseRoutes = getCourses().map((c) => ({
    url: `${baseUrl}/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = getBlogPosts().map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...courseRoutes, ...blogRoutes];
}
