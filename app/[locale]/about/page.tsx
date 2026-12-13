import type { Metadata } from "next";
import Image from "next/image";
import { FactsBento } from "@/components/facts-bento";
import { SkillsGrid } from "@/components/skills-grid";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/card";
import { personal } from "@/lib/data";
import { withBase } from "@/lib/utils";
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
    <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      {/* Editorial opening: portrait + narrative */}
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="order-2 lg:order-1">
          <p className="text-sm font-medium text-accent">{t.aboutTeaser.title}</p>
          <h1 className="mt-3 text-3xl font-black leading-snug tracking-tight sm:text-4xl">
            {t.aboutTeaser.lead}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="neutral">{personal.born[locale]}</Badge>
            <Badge tone="neutral">{personal.based[locale]}</Badge>
            <Badge tone="gold">
              <span dir="ltr">MBA / DBA</span>
            </Badge>
          </div>
          <div className="mt-8 space-y-4 text-base font-light leading-9 text-muted-foreground">
            <p>{t.aboutTeaser.body1}</p>
            <p>{t.aboutTeaser.body2}</p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="order-1 lg:order-2">
          <figure className="group relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-teal-400/30 via-blue-500/25 to-indigo-500/30 opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
            />
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-lift transition-colors duration-500 group-hover:border-accent/50">
              <Image
                src={withBase("/founder-portrait.webp")}
                alt={t.hero.portraitAlt}
                width={1086}
                height={1448}
                sizes="(max-width: 640px) 384px, (max-width: 1024px) 448px, 448px"
                className="h-auto w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            </div>
          </figure>
        </Reveal>
      </div>

      {/* Values */}
      <section className="mt-20">
        <SectionHeader title={t.values.title} subtitle={t.values.subtitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {t.values.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-card">
                <p className="text-sm font-bold text-accent">{`0${i + 1}`}</p>
                <h3 className="mt-2 font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm font-light text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick facts */}
      <section className="mt-20">
        <SectionHeader title={t.facts.title} />
        <FactsBento />
      </section>

      {/* Skills */}
      <section className="mt-20">
        <SectionHeader title={t.skills.title} subtitle={t.skills.subtitle} />
        <SkillsGrid />
      </section>
    </div>
  );
}
