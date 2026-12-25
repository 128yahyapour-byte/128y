"use client";

import { Counter } from "@/components/counter";
import { Reveal } from "@/components/reveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Verified numbers, set like a ledger: hairline cells, oversized tabular
 * numerals with the unit in the accent. Every value comes from the résumé or
 * a project narrative — no estimates.
 */
export function FactsBento({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const items = compact ? t.facts.items.slice(0, 3) : t.facts.items;

  return (
    <div
      className={cn(
        "grid gap-px overflow-hidden rounded-2xl border border-border bg-border",
        compact
          ? "grid-cols-1 sm:grid-cols-3"
          : "grid-cols-2 lg:grid-cols-5"
      )}
    >
      {items.map((item, i) => (
        <Reveal key={item.label} delay={i * 0.07} className="bg-card">
          <div className="flex h-full flex-col justify-between gap-6 p-6">
            <p className="flex items-baseline gap-1">
              <Counter
                value={item.value}
                className="block text-5xl font-semibold tracking-tight text-foreground sm:text-6xl"
              />
              <span className="text-xl font-semibold text-accent sm:text-2xl">
                {item.suffix}
              </span>
            </p>
            <p className="text-sm font-light leading-6 text-muted-foreground">
              {item.label}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
