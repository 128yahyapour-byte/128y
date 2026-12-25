import type { Metadata } from "next";
import { FactsBento } from "@/components/facts-bento";
import { FounderPortrait } from "@/components/founder-portrait";
import { SkillsGrid } from "@/components/skills-grid";
import { SectionHeader } from "@/components/section-header";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/card";
import { personal } from "@/lib/data";
import { sectionIndex } from "@/lib/utils";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;
  return { title: t.nav.about, description: t.meta.description };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        {/* Editorial opening: narrative with the portrait between paragraphs */}
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-accent" />
              {t.nav.about}
            </p>
            <h1 className="display-2 mt-5">{t.aboutTeaser.lead}</h1>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="neutral">{personal.born[locale]}</Badge>
              <Badge tone="neutral">{personal.based[locale]}</Badge>
              <Badge tone="gold">
                <span dir="ltr">MBA / DBA</span>
              </Badge>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-8 text-base font-light leading-9 text-muted-foreground">
              <p>{t.aboutTeaser.body1}</p>
              <FounderPortrait alt={t.hero.portraitAlt} />
              <p>{t.aboutTeaser.body2}</p>
            </div>
          </Reveal>
        </div>

        {/* Values */}
        <section className="mt-20">
          <SectionHeader
            index={sectionIndex(1, locale)}
            title={t.values.title}
            subtitle={t.values.subtitle}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {t.values.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-card">
                  <p className="numeral text-sm font-medium text-accent">{`0${i + 1}`}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-7 text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Quick facts */}
        <section className="mt-20">
          <SectionHeader index={sectionIndex(2, locale)} title={t.facts.title} />
          <FactsBento />
        </section>

        {/* Skills */}
        <section className="mt-20">
          <SectionHeader
            index={sectionIndex(3, locale)}
            title={t.skills.title}
            subtitle={t.skills.subtitle}
          />
          <SkillsGrid />
        </section>
      </div>
    </PageTransition>
  );
}
