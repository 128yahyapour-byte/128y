import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/projects-grid";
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
    path: "projects/",
    title: t.pageMeta.projects.title,
    description: t.pageMeta.projects.description,
    image: `/${locale}/og/projects/og.png`,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: t.nav.projects, path: "projects/" },
        ])}
      />
      <SectionHeader
        as="h1"
        title={t.projects.title}
        subtitle={t.projects.subtitle}
      />
      <ProjectsGrid />
    </div>
  );
}
