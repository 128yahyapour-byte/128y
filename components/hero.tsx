"use client";

import { Branches } from "@lucasmarkes/hairline/react";
import { useI18n } from "@/lib/i18n";
import { contact, personal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowIcon, DownloadIcon, MailIcon } from "@/components/ui/icons";
import { HeroReveal, MaskReveal, PopReveal } from "@/components/reveal";
import { Magnetic } from "@/components/magnetic";

/**
 * The first screen: a typographic headline that arrives word by word, the
 * personal statement, two calls to action, and the path drawing on the right.
 */
export function Hero({ hasResume = false }: { hasResume?: boolean }) {
  const { locale, t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-wash pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-12 sm:pt-16 lg:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Type stack */}
          <div className="lg:col-span-7">
            <HeroReveal>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                {t.hero.eyebrow}
              </p>
            </HeroReveal>

            <h1 className="display mt-6">
              <MaskReveal text={t.hero.name} />
            </h1>

            <HeroReveal delay={0.22}>
              <p className="statement mt-6 max-w-xl text-foreground">
                {t.hero.statement}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.3}>
              <p className="mt-5 max-w-xl text-pretty text-base font-light leading-8 text-muted-foreground">
                {t.hero.positioning}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.38}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button href={`/${locale}/contact/`} size="lg">
                    <MailIcon width={18} height={18} />
                    {t.hero.ctaContact}
                  </Button>
                </Magnetic>
                <Button
                  href={`/${locale}/projects/`}
                  variant="secondary"
                  size="lg"
                >
                  {t.hero.ctaProjects}
                  <ArrowIcon width={18} height={18} className="rtl:-scale-x-100" />
                </Button>
                {hasResume ? (
                  <Button href="/resume.pdf" download variant="ghost" size="lg">
                    <DownloadIcon width={18} height={18} />
                    {t.hero.ctaResume}
                  </Button>
                ) : null}
              </div>
              <p className="mt-5 text-xs text-muted-foreground">{t.hero.trust}</p>
            </HeroReveal>
          </div>

          {/* Signature: a hairline commit graph that answers the pointer */}
          <div className="lg:col-span-5">
            <PopReveal delay={0.24}>
              <figure>
                <div className="figure-frame p-2">
                  <Branches
                    label={t.hero.figureLabel}
                    intensity={0.6}
                    className="w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-center gap-3 text-[0.7rem] text-muted-foreground">
                  <span aria-hidden="true" className="h-px w-6 bg-border" />
                  {t.hero.figureCaption}
                </figcaption>
              </figure>
            </PopReveal>
          </div>
        </div>

        {/* Direct reach + personal facts, on one rule */}
        <HeroReveal delay={0.46}>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
            <a href={contact.phoneHref} className="transition-colors hover:text-accent">
              <span className="text-xs text-muted-foreground/70">
                {t.contact.phoneLabel}
              </span>{" "}
              <span dir="ltr" className="numeral font-medium text-foreground">
                {contact.phoneDisplay[locale]}
              </span>
            </a>
            <a href={contact.emailHref} className="transition-colors hover:text-accent">
              <span className="text-xs text-muted-foreground/70">
                {t.contact.emailLabel}
              </span>{" "}
              <span dir="ltr" className="font-medium text-foreground">
                {contact.email}
              </span>
            </a>
            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
            <span>{personal.born[locale]}</span>
            <span>{personal.based[locale]}</span>
          </div>
        </HeroReveal>
      </div>
    </section>
  );
}
