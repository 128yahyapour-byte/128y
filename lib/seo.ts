import type { Metadata } from "next";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { contact } from "@/lib/data";

/** Canonical origin of the site (set at build time; never "localhost" in output). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://128y.ir"
).replace(/\/+$/, "");

/** The personal brand this domain carries — used as the site name everywhere. */
export const SITE_NAME = "128Y";

export function dictOf(locale: Locale) {
  return locale === "en" ? en : fa;
}

export function localePath(locale: Locale, path = "") {
  const clean = path.replace(/^\/+/, "");
  return `/${locale}/${clean}`;
}

type PageMetaInput = {
  locale: Locale;
  /** Path after the locale segment, e.g. "about/" or "blog/market-first/". */
  path?: string;
  title: string;
  description: string;
  /** Share image; defaults to the locale's built og.png card. */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

/**
 * Complete per-page metadata: canonical URL, hreflang alternates (with
 * x-default), Open Graph / Twitter cards with a large image, and robots hints
 * that let Google show full-size previews.
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  const canonical = localePath(locale, path);
  const ogImage = image ?? `/${locale}/og.png`;
  const base = {
    title,
    description,
    locale: locale === "fa" ? "fa_IR" : "en_US",
    siteName: SITE_NAME,
    url: canonical,
    images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
  };
  const openGraph =
    type === "article" && publishedTime
      ? { ...base, type: "article" as const, publishedTime }
      : { ...base, type: "website" as const };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        fa: localePath("fa", path),
        en: localePath("en", path),
        "x-default": localePath("fa", path),
      },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

/**
 * Site-wide structured data: the person behind 128Y and the website itself.
 * Keeps the existing facts only (name, roles, contacts, language, expertise).
 */
export function personGraph(locale: Locale) {
  const t = dictOf(locale);
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: locale === "en" ? "Hossein Yahyapour" : "حسین یحیی‌پور",
    alternateName: [
      "حسین یحیی‌پور",
      "حسین یحیی پور",
      "Hossein Yahyapour",
      "Hossein YahyaPour",
    ],
    url: `${SITE_URL}/${locale}/`,
    image: `${SITE_URL}/founder-portrait.webp`,
    email: contact.email,
    telephone: "+989358424402",
    jobTitle: [
      "Founder & Business Strategist",
      "Product Manager",
      "بنیان‌گذار استارتاپ",
      "مدیر محصول",
    ],
    description: t.meta.description,
    knowsLanguage: ["fa", "en"],
    knowsAbout: [
      "مدیریت محصول",
      "استارتاپ",
      "طراحی سایت",
      "استراتژی کسب‌وکار",
      "مدل درآمدی",
      "Product Management",
      "Startups",
      "Web Design",
      "Business Strategy",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "MBA — Master of Business Administration",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "DBA — Doctor of Business Administration",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "en" ? "Mashhad" : "مشهد",
      addressCountry: "IR",
    },
    sameAs: [contact.telegramHref, contact.instagramHref],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ["128y.ir", "حسین یحیی‌پور", "Hossein Yahyapour"],
    url: `${SITE_URL}/`,
    inLanguage: ["fa-IR", "en-US"],
    description: t.meta.description,
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  return { "@context": "https://schema.org", "@graph": [website, person] };
}

/** Breadcrumb trail for a sub-page: home first, then the current page. */
export function breadcrumbLd(
  locale: Locale,
  trail: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "en" ? "Home" : "خانه",
        item: `${SITE_URL}/${locale}/`,
      },
      ...trail.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.name,
        item: `${SITE_URL}/${locale}/${item.path}`,
      })),
    ],
  };
}

/** Blog post markup, tied to the same Person/WebSite ids as the layout. */
export function blogPostingLd({
  locale,
  slug,
  title,
  description,
  date,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  date: string;
}) {
  const url = `${SITE_URL}/${locale}/blog/${slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: locale === "fa" ? "fa-IR" : "en-US",
    mainEntityOfPage: url,
    url,
    image: `${SITE_URL}/${locale}/blog/${slug}/og.png`,
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}
