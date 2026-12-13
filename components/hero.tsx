"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { contact } from "@/lib/data";
import { withBase } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { MailIcon } from "@/components/ui/icons";
import { HeroReveal } from "@/components/reveal";

export function Hero() {
  const { locale, t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      {/* Aurora background, purely decorative */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Text side (inline-start: right in RTL, left in LTR) */}
          <div>
            <HeroReveal delay={0}>
              <p className="text-sm font-medium text-accent">{t.hero.kicker}</p>
            </HeroReveal>

            <HeroReveal delay={0.08}>
              <h1 className="mt-4 text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                {t.hero.name}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.16}>
              <Badge tone="gold" className="mt-4">
                <span dir="ltr">{t.hero.degrees}</span>
              </Badge>
              <p className="mt-5 text-lg font-light leading-8 text-muted-foreground sm:text-xl sm:leading-9">
                {t.hero.positioning}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.26}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={`/${locale}/contact/`} size="lg">
                  <MailIcon width={18} height={18} />
                  {t.hero.ctaContact}
                </Button>
                <Button href={`/${locale}/projects/`} variant="secondary" size="lg">
                  {t.nav.projects}
                </Button>
              </div>
              <p className="mt-4 text-xs text-muted-foreground/70">
                {t.hero.trust}
              </p>
            </HeroReveal>
          </div>

          {/* Portrait side: dark studio backdrop blended into the dark theme,
              with a soft accent glow separating the subject from the page. */}
          <HeroReveal delay={0.18} className="w-full">
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-teal-400/40 via-blue-500/30 to-indigo-500/40 opacity-60 blur-3xl dark:opacity-90"
              />
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-lift dark:[mix-blend-mode:lighten]">
                <Image
                  src={withBase("/founder-portrait.webp")}
                  alt={t.hero.portraitAlt}
                  width={1086}
                  height={1448}
                  priority
                  sizes="(max-width: 640px) 384px, (max-width: 1024px) 448px, 540px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </HeroReveal>
        </div>
      </div>

      {/* Phone/email quick reach, part of hero credibility */}
      <HeroReveal delay={0.34} className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
          <a href={contact.phoneHref} className="hover:text-accent">
            {t.contact.phoneLabel}:{" "}
            <span dir="ltr" className="font-medium">
              {contact.phoneDisplay[locale]}
            </span>
          </a>
          <a href={contact.emailHref} className="hover:text-accent">
            {t.contact.emailLabel}:{" "}
            <span dir="ltr" className="font-medium">
              {contact.email}
            </span>
          </a>
        </div>
      </HeroReveal>
    </section>
  );
}
