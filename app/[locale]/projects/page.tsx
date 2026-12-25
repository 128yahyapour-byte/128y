import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/projects-grid";
import { SectionHeader } from "@/components/section-header";
import { PageTransition } from "@/components/page-transition";
import { sectionIndex } from "@/lib/utils";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;
  return { title: t.nav.projects, description: t.meta.description };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as "fa" | "en";
  const t = locale === "en" ? en : fa;

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <SectionHeader
          index={sectionIndex(1, locale)}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />
        <ProjectsGrid />
      </div>
    </PageTransition>
  );
}
