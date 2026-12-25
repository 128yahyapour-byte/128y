"use client";

import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { Magnetic } from "@/components/magnetic";

/** Final conversion block, shared across pages. */
export function CtaSection() {
  const { locale, t } = useI18n();

  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 text-center shadow-card sm:p-16">
        <span aria-hidden="true" className="hero-wash absolute inset-0 opacity-70" />
        <div className="relative">
          <h2 className="display-2 mx-auto max-w-2xl">{t.cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-sm font-light leading-7 text-muted-foreground sm:text-base">
            {t.cta.subtitle}
          </p>
          <div className="mt-9 flex justify-center">
            <Magnetic>
              <Button href={`/${locale}/contact/`} size="lg">
                {t.cta.button}
              </Button>
            </Magnetic>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
