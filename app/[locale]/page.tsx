import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { TrustBar } from "@/components/trust-bar";
import { FactsBento } from "@/components/facts-bento";
import { SkillsGrid } from "@/components/skills-grid";
import { Timeline } from "@/components/timeline";
import { ProjectsGrid } from "@/components/projects-grid";
import { ProcessSection } from "@/components/process-flow";
import { CtaSection } from "@/components/cta";
import { FounderPortrait } from "@/components/founder-portrait";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { PageTransition } from "@/components/page-transition";
import { ArrowIcon } from "@/components/ui/icons";
import { sectionIndex } from "@/lib/utils";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { formatPostDate, getPosts } from "@/lib/blog";
import { hasResumePdf } from "@/lib/resume";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === "en" ? "en" : "fa";
  const t = locale === "en" ? en : fa;
  const image = {
    url: `/${locale}/og.png`,
    width: 1200,
    height: 630,
    alt: t.hero.name,
  };
  return {
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: t.hero.name,
      url: `/${locale}/`,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [image],
    },
  };
}

/** Two-digit section index in the reader's own numerals (۰۲ / 02). */
const numeral = sectionIndex;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;
  const no = (n: number) => numeral(n, locale);
  const posts = getPosts(locale);

  return (
    <PageTransition>
      <Hero hasResume={hasResumePdf} />
      <TrustBar />

      {/* 02 — About: editorial lead, the portrait between paragraphs, then the numbers */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <SectionHeader index={no(2)} title={t.aboutTeaser.title} />

        <Reveal>
          <div className="max-w-3xl">
            <p className="statement">{t.aboutTeaser.lead}</p>
            <p className="mt-6 text-base font-light leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              {t.aboutTeaser.body1}
            </p>
            <FounderPortrait alt={t.hero.portraitAlt} className="my-10" />
            <p className="text-base font-light leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              {t.aboutTeaser.body2}
            </p>
            <Button
              href={`/${locale}/about/`}
              variant="ghost"
              className="group mt-4 px-0 hover:bg-transparent hover:underline"
            >
              {t.aboutTeaser.more}
              <ArrowIcon
                width={16}
                height={16}
                className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              />
            </Button>
          </div>
        </Reveal>

        <div className="mt-16">
          <Reveal>
            <p className="eyebrow mb-5">{t.facts.title}</p>
          </Reveal>
          <FactsBento />
        </div>
      </section>

      {/* 03 — The method, each step anchored to a real venture */}
      <ProcessSection index={no(3)} />

      {/* 04 — Capabilities */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <SectionHeader
          index={no(4)}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />
        <SkillsGrid />
      </section>

      {/* 05 — The whole journey, oldest first */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <SectionHeader
          index={no(5)}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />
        <Timeline />
        <Reveal>
          <Button
            href={`/${locale}/projects/`}
            variant="ghost"
            className="group mt-10 px-0 hover:bg-transparent hover:underline"
          >
            {t.nav.projects}
            <ArrowIcon
              width={16}
              height={16}
              className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Button>
        </Reveal>
      </section>

      {/* 06 — The portfolio, as case-study doors */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <SectionHeader
          index={no(6)}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />
        <ProjectsGrid />
      </section>

      {/* 07 — Writing */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <SectionHeader
          index={no(7)}
          title={t.blog.title}
          subtitle={t.blog.subtitle}
        />
        {posts.length > 0 ? (
          <ul className="grid gap-5 md:grid-cols-2">
            {posts.slice(0, 2).map((post, i) => (
              <li key={post.slug}>
                <Reveal delay={i * 0.06} className="h-full">
                  <Link
                    href={`/${locale}/blog/${post.slug}/`}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift"
                  >
                    <p className="numeral text-xs font-medium text-accent">
                      <time dateTime={post.date}>
                        {formatPostDate(post.date, locale)}
                      </time>
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-7 text-muted-foreground">
                      {post.description}
                    </p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : null}
        <Reveal>
          <Button
            href={`/${locale}/blog/`}
            variant="secondary"
            className="group mt-8"
          >
            {t.blog.all}
            <ArrowIcon
              width={16}
              height={16}
              className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Button>
        </Reveal>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-4">
        <CtaSection />
      </div>
    </PageTransition>
  );
}
