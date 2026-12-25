"use client";

import { useI18n } from "@/lib/i18n";
import { ventures } from "@/lib/data";

/**
 * The résumé's own trust strip: every venture, moving slowly on one rule.
 * The second copy is a clone for the seamless loop and is hidden from
 * assistive tech (and from reduced-motion readers, where the strip stands still).
 */
export function TrustBar() {
  const { locale, t } = useI18n();
  const items = [...ventures].sort((a, b) => a.startYear - b.startYear);

  return (
    <section aria-label={t.trustBar.label} className="border-y border-border">
      <div className="mx-auto max-w-6xl px-5 pt-7">
        <p className="eyebrow">{t.trustBar.label}</p>
      </div>

      <div className="marquee py-6" dir="ltr">
        <ul className="marquee-track items-center gap-10 px-5">
          {[0, 1].map((copy) => (
            <li
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className={
                copy === 1
                  ? "marquee-dup flex shrink-0 items-center gap-10"
                  : "flex shrink-0 items-center gap-10"
              }
            >
              {items.map((v) => (
                <span
                  key={v.slug}
                  className="flex items-baseline gap-2 whitespace-nowrap"
                >
                  <span className="text-base font-semibold tracking-tight">
                    {locale === "en" ? v.nameEn : v.name}
                  </span>
                  <span className="numeral text-xs text-muted-foreground">
                    {v.years[locale]}
                  </span>
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
