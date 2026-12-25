"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";
import { Badge } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * The career journey, oldest first.
 *  - Desktop: a milestone rail — pick a year and its venture opens underneath.
 *  - Mobile: the same milestones as a vertical ledger, everything readable.
 * Both read from one sorted list, so the order can never drift apart.
 */
export function Timeline({ limit }: { limit?: number }) {
  const { locale, t } = useI18n();
  const items = useMemo(
    () =>
      (limit ? ventures.slice(0, limit) : ventures).sort(
        (a, b) => a.startYear - b.startYear
      ),
    [limit]
  );
  const [active, setActive] = useState(0);
  const current = items[Math.min(active, items.length - 1)];

  return (
    <div>
      {/* ---------- Desktop: milestone rail ---------- */}
      <div className="hidden lg:block">
        <div className="relative pb-2">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-[5px] h-px bg-border"
          />
          <span
            aria-hidden="true"
            className="absolute top-[5px] start-0 h-px bg-accent transition-[width] duration-500 ease-out"
            style={{
              width: `${items.length > 1 ? (active / (items.length - 1)) * 100 : 100}%`,
            }}
          />
          <ol
            className="relative grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
            }}
          >
            {items.map((v, i) => {
              const isActive = i === active;
              return (
                <li key={v.slug}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group flex w-full flex-col items-start gap-2 text-start"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2.5 rounded-full border transition-all duration-300",
                        i <= active
                          ? "border-accent bg-accent"
                          : "border-border bg-background group-hover:border-accent",
                        isActive && "ring-4 ring-accent/20"
                      )}
                    />
                    <span
                      className={cn(
                        "numeral text-xs transition-colors",
                        isActive
                          ? "text-accent"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      {v.years[locale]}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-medium leading-5 transition-colors",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      {locale === "en" ? v.nameEn : v.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Selected milestone */}
        <div
          key={current.slug}
          className="mt-10 rounded-2xl border border-border bg-card p-8 shadow-card"
        >
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {locale === "en" ? current.nameEn : current.name}
            </h3>
            <Badge tone="neutral">
              <span dir="ltr">{current.years[locale]}</span>
            </Badge>
            <Badge tone={current.role === "founder" ? "gold" : "accent"}>
              {current.roleLabel[locale]}
            </Badge>
            {current.domain ? (
              <span
                dir="ltr"
                className="numeral text-sm font-medium text-muted-foreground"
              >
                {current.domain}
              </span>
            ) : null}
          </div>

          <p className="mt-3 text-sm font-semibold text-accent">
            {current.metrics[locale]}
          </p>
          <p className="mt-4 max-w-3xl text-pretty text-base font-light leading-8 text-muted-foreground">
            {current.desc[locale]}
          </p>

          <Link
            href={`/${locale}/work/${current.slug}/`}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            {t.work.read}
            <ArrowIcon
              width={16}
              height={16}
              className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* ---------- Mobile: vertical ledger ---------- */}
      <ol className="relative space-y-8 ps-7 lg:hidden">
        <span
          aria-hidden="true"
          className="absolute inset-y-2 start-[5px] w-px bg-border"
        />
        {items.map((v, i) => (
          <li key={v.slug} className="relative">
            <span
              aria-hidden="true"
              className="absolute -start-7 top-1.5 size-2.5 rounded-full border border-accent bg-background"
            />
            <Reveal delay={Math.min(i * 0.04, 0.2)}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold tracking-tight">
                  {locale === "en" ? v.nameEn : v.name}
                </h3>
                <Badge tone="neutral">
                  <span dir="ltr">{v.years[locale]}</span>
                </Badge>
              </div>
              <p className="mt-1 text-xs font-semibold text-accent">
                {v.metrics[locale]}
              </p>
              <p className="mt-1 max-w-prose text-sm font-light leading-7 text-muted-foreground">
                {v.desc[locale]}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Badge tone={v.role === "founder" ? "gold" : "accent"}>
                  {v.roleLabel[locale]}
                </Badge>
                <Link
                  href={`/${locale}/work/${v.slug}/`}
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  {t.work.read}
                </Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
