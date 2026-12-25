"use client";

import { useI18n } from "@/lib/i18n";
import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/reveal";

/** Three capability groups, each a hairline card that lifts on hover. */
export function SkillsGrid() {
  const { locale } = useI18n();

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {skillGroups.map((group, i) => (
        <Reveal key={group.key} delay={i * 0.08} className="h-full">
          <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-accent">
                {group.title[locale]}
              </h3>
              <span className="numeral text-xs text-muted-foreground/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-6 space-y-4">
              {group.items[locale].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-light leading-7 text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-3.5 h-px w-3 shrink-0 bg-accent/70 transition-all duration-300 group-hover:w-5"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
