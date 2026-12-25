"use client";

import { useState } from "react";
import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { processSteps, ventures } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { ArrowIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

/**
 * "How an idea becomes a business": seven steps on the left, and on the right
 * the selected step with the venture that actually went through it. The proof
 * always links to a real case study — nothing is illustrated with fiction.
 */
export function ProcessFlow() {
  const { locale, t } = useI18n();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const step = processSteps[active];
  const venture = ventures.find((v) => v.slug === step.venture);

  // On phones the detail panel sits below the list: bring it into view, but
  // only when it is off screen, so the tap never jumps the page.
  const select = (index: number) => {
    setActive(index);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      panelRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <ol className="lg:col-span-5">
        {processSteps.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => select(i)}
                aria-pressed={isActive}
                className={cn(
                  "group flex w-full items-baseline gap-5 border-b border-border py-4 text-start transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "numeral text-xs transition-colors",
                    isActive ? "text-accent" : "text-muted-foreground/60"
                  )}
                >
                  {item.no}
                </span>
                <span
                  className={cn(
                    "text-lg font-medium transition-colors sm:text-xl",
                    isActive ? "text-foreground" : "group-hover:text-foreground"
                  )}
                >
                  {item.title[locale]}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "ms-auto h-px w-6 self-center transition-all duration-300",
                    isActive ? "w-10 bg-accent" : "bg-border group-hover:bg-accent/50"
                  )}
                />
              </button>
            </li>
          );
        })}
      </ol>

      <div
        ref={panelRef}
        className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.key}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-border bg-card p-7 shadow-card sm:p-9"
          >
            <p className="eyebrow numeral flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              {step.no}
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              {step.title[locale]}
            </h3>
            <p className="mt-4 text-pretty text-base font-light leading-8 text-muted-foreground">
              {step.desc[locale]}
            </p>

            <div className="mt-7 border-t border-border pt-6">
              <p className="eyebrow">{t.process.proofLabel}</p>
              <p className="mt-3 text-pretty text-sm leading-8 text-foreground/90">
                {step.proof[locale]}
              </p>
              {venture ? (
                <Link
                  href={`/${locale}/work/${venture.slug}/`}
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                >
                  {t.process.viewCase}
                  <ArrowIcon
                    width={16}
                    height={16}
                    className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Section wrapper so the page file stays a composition. */
export function ProcessSection({ index }: { index: string }) {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <SectionHeader
        index={index}
        eyebrow={t.process.eyebrow}
        title={t.process.title}
        subtitle={t.process.subtitle}
      />
      <ProcessFlow />
    </section>
  );
}
