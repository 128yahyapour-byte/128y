import type { Metadata } from "next";
import { Timeline } from "@/components/timeline";
import { SectionHeader } from "@/components/section-header";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;
  return pageMetadata({
    locale,
    path: "experience/",
    title: t.pageMeta.experience.title,
    description: t.pageMeta.experience.description,
    image: `/${locale}/og/experience/og.png`,
  });
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: t.nav.experience, path: "experience/" },
        ])}
      />
      <SectionHeader
        as="h1"
        title={t.experience.title}
        subtitle={t.experience.subtitle}
      />
      <Timeline />
    </div>
  );
}
