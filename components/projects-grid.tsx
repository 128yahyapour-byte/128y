"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";
import { Badge } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { ArrowIcon } from "@/components/ui/icons";
import { cn, localizeNumber } from "@/lib/utils";

/**
 * The portfolio, oldest first. An asymmetric grid — every other card takes
 * two thirds of the row — so the eye moves instead of scanning a table.
 * Each card is a doorway to its case study.
 */
export function ProjectsGrid({ limit }: { limit?: number }) {
  const { locale, t } = useI18n();
  const items = (limit ? ventures.slice(0, limit) : ventures).sort(
    (a, b) => a.startYear - b.startYear
  );

  return (
    <div className="grid gap-5 md:grid-cols-6">
      {items.map((v, i) => {
        const wide = i % 2 === 0;
        return (
          <Reveal
            key={v.slug}
            delay={Math.min(i * 0.04, 0.2)}
            className={cn("h-full", wide ? "md:col-span-4" : "md:col-span-2")}
          >
            <Link
              href={`/${locale}/work/${v.slug}/`}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="numeral text-xs text-muted-foreground/70">
                  {localizeNumber(i + 1, locale).padStart(2, locale === "fa" ? "۰" : "0")}
                </span>
                <Badge tone={v.role === "founder" ? "gold" : "accent"}>
                  {v.roleLabel[locale]}
                </Badge>
              </div>

              <h3
                className={cn(
                  "mt-5 font-semibold tracking-tight",
                  wide ? "text-3xl sm:text-4xl" : "text-2xl"
                )}
              >
                {locale === "en" ? v.nameEn : v.name}
              </h3>

              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-xs">
                <span className="numeral font-medium text-muted-foreground">
                  {v.years[locale]}
                </span>
                <span className="text-accent">{v.metrics[locale]}</span>
              </p>

              <p className="mt-4 max-w-prose text-sm font-light leading-7 text-muted-foreground">
                {v.desc[locale]}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-7">
                {v.domain ? (
                  <span
                    dir="ltr"
                    className="numeral text-xs font-medium text-muted-foreground"
                  >
                    {v.domain}
                  </span>
                ) : (
                  <span aria-hidden="true" />
                )}
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  {t.work.read}
                  <ArrowIcon
                    width={16}
                    height={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
