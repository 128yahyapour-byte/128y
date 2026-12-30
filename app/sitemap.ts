import type { MetadataRoute } from "next";
import { getPostSlugs } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const pages = ["", "about/", "experience/", "projects/", "blog/", "contact/"];

/** Every URL carries its fa/en/x-default alternates, so Google sees the pair. */
export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = getPostSlugs();
  const languages = (path: string) => ({
    fa: `${SITE_URL}/fa/${path}`,
    en: `${SITE_URL}/en/${path}`,
    "x-default": `${SITE_URL}/fa/${path}`,
  });

  return (["fa", "en"] as const).flatMap((locale) => [
    ...pages.map((page) => ({
      url: `${SITE_URL}/${locale}/${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.7,
      alternates: { languages: languages(page) },
    })),
    ...slugs.map((slug) => ({
      url: `${SITE_URL}/${locale}/blog/${slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: languages(`blog/${slug}/`) },
    })),
  ]);
}
