import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ventures } from "@/lib/data";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/card";
import { ArrowIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

// Only the ventures that exist at build time are served; anything else is 404.
export const dynamicParams = false;

function localeOf(raw: string): Locale {
  return raw === "en" ? "en" : "fa";
}

/** Chronological order — the same order the timeline and the grid use. */
const ordered = [...ventures].sort((a, b) => a.startYear - b.startYear);

export function generateStaticParams() {
  return ventures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = localeOf(raw);
  const v = ventures.find((item) => item.slug === slug);
  if (!v) return {};
  const name = locale === "en" ? v.nameEn : v.name;
  const description = v.desc[locale];
  const image = {
    url: `/${locale}/work/${slug}/og.png`,
    width: 1200,
    height: 630,
    alt: name,
  };

  return {
    title: name,
    description,
    alternates: {
      canonical: `/${locale}/work/${slug}/`,
      languages: { fa: `/fa/work/${slug}/`, en: `/en/work/${slug}/` },
    },
    openGraph: {
      title: name,
      description,
      type: "article",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      url: `/${locale}/work/${slug}/`,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: [image],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = localeOf(raw);
  const t = locale === "en" ? en : fa;
  const v = ventures.find((item) => item.slug === slug);
  if (!v) notFound();

  const index = ordered.findIndex((item) => item.slug === slug);
  const prev = ordered[index - 1];
  const next = ordered[index + 1];
  const name = locale === "en" ? v.nameEn : v.name;

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
        <Reveal>
          <Link
            href={`/${locale}/projects/`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            <ArrowIcon
              width={16}
              height={16}
              className="rotate-180 rtl:-scale-x-100"
            />
            {t.work.back}
          </Link>

          <p className="eyebrow mt-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-7 bg-accent" />
            <span className="numeral">{v.years[locale]}</span>
            <span aria-hidden="true">·</span>
            {v.roleLabel[locale]}
          </p>

          <h1 className="display mt-5">{name}</h1>

          <p className="mt-5 text-lg font-medium text-accent">{v.metrics[locale]}</p>
          {v.domain ? (
            <p
              dir="ltr"
              className="numeral mt-2 text-sm font-medium text-muted-foreground"
            >
              {v.domain}
            </p>
          ) : null}
        </Reveal>

        {/* The narrative, at reading measure */}
        <Reveal delay={0.08}>
          <section className="mt-12 max-w-3xl border-t border-border pt-8">
            <h2 className="eyebrow">{t.work.narrative}</h2>
            <p className="mt-5 text-pretty text-lg font-light leading-9 text-foreground/90">
              {v.story[locale]}
            </p>
          </section>
        </Reveal>

        {/* Facts, as a hairline ledger */}
        <Reveal delay={0.12}>
          <section className="mt-12">
            <h2 className="eyebrow">{t.work.facts}</h2>
            <dl className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              <div className="bg-card p-6">
                <dt className="text-xs text-muted-foreground">{t.work.roleLabel}</dt>
                <dd className="mt-2 text-base font-medium">{v.roleLabel[locale]}</dd>
              </div>
              <div className="bg-card p-6">
                <dt className="text-xs text-muted-foreground">{t.work.periodLabel}</dt>
                <dd className="numeral mt-2 text-base font-medium">
                  {v.years[locale]}
                </dd>
              </div>
              <div className="bg-card p-6">
                <dt className="text-xs text-muted-foreground">{t.work.outcomeLabel}</dt>
                <dd className="mt-2 text-base font-medium text-accent">
                  {v.metrics[locale]}
                </dd>
              </div>
              <div className="bg-card p-6">
                <dt className="text-xs text-muted-foreground">{t.work.domainLabel}</dt>
                <dd className="mt-2 text-base font-medium">
                  {v.domain ? (
                    <span dir="ltr" className="numeral">
                      {v.domain}
                    </span>
                  ) : (
                    <span aria-hidden="true">—</span>
                  )}
                </dd>
              </div>
            </dl>
          </section>
        </Reveal>

        {/* Where this venture sits in the journey */}
        <Reveal delay={0.16}>
          <nav
            aria-label={t.work.positionLabel}
            className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/${locale}/work/${prev.slug}/`}
                className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
              >
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ArrowIcon
                    width={14}
                    height={14}
                    className="rotate-180 rtl:-scale-x-100"
                  />
                  {t.work.prev}
                </span>
                <span className="mt-2 block text-lg font-semibold tracking-tight group-hover:text-accent">
                  {locale === "en" ? prev.nameEn : prev.name}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {next ? (
              <Link
                href={`/${locale}/work/${next.slug}/`}
                className="group rounded-xl border border-border bg-card p-5 text-end transition-colors hover:border-accent/50"
              >
                <span className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
                  {t.work.next}
                  <ArrowIcon
                    width={14}
                    height={14}
                    className="rtl:-scale-x-100"
                  />
                </span>
                <span className="mt-2 block text-lg font-semibold tracking-tight group-hover:text-accent">
                  {locale === "en" ? next.nameEn : next.name}
                </span>
              </Link>
            ) : null}
          </nav>
        </Reveal>

        {/* Closing call */}
        <Reveal delay={0.2}>
          <section className="mt-16 rounded-2xl border border-border bg-card p-8 text-center shadow-card sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.work.ctaTitle}
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Badge tone="neutral">
                <span dir="ltr">MBA / DBA</span>
              </Badge>
              <Badge tone="gold">{v.roleLabel[locale]}</Badge>
            </div>
            <Button href={`/${locale}/contact/`} size="lg" className="mx-auto mt-7">
              {t.work.ctaButton}
            </Button>
          </section>
        </Reveal>
      </article>
    </PageTransition>
  );
}
