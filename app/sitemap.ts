import type { MetadataRoute } from "next";
import { getPostSlugs } from "@/lib/blog";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const pages = ["", "about/", "experience/", "projects/", "blog/", "contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = getPostSlugs();
  return (["fa", "en"] as const).flatMap((locale) => [
    ...pages.map((page) => ({
      url: `${SITE_URL}/${locale}/${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.7,
    })),
    ...slugs.map((slug) => ({
      url: `${SITE_URL}/${locale}/blog/${slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);
}
