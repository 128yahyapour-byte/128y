"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { contact, monogram } from "@/lib/data";
import {
  MailIcon,
  PhoneIcon,
  SendIcon,
  InstagramIcon,
} from "@/components/ui/icons";

export function Footer() {
  const { locale, t } = useI18n();

  const links = [
    { href: `/${locale}/about/`, label: t.nav.about },
    { href: `/${locale}/experience/`, label: t.nav.experience },
    { href: `/${locale}/projects/`, label: t.nav.projects },
    { href: `/${locale}/blog/`, label: t.nav.blog },
    { href: `/${locale}/contact/`, label: t.nav.contact },
  ];

  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-lg border border-border bg-card text-sm font-semibold"
            >
              {monogram.initials[locale]}
            </span>
            <p className="text-lg font-semibold tracking-tight">{t.hero.name}</p>
          </div>
          <p className="mt-3 max-w-56 text-sm font-light leading-6 text-muted-foreground">
            {t.footer.tagline}
          </p>
        </div>

        <nav aria-label={t.a11y.footerNav}>
          <p className="eyebrow">{t.footer.nav}</p>
          <ul className="mt-4 space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">{t.footer.reach}</p>
          <ul className="mt-4 space-y-1">
            <li>
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <PhoneIcon width={18} height={18} />
                <span dir="ltr" className="numeral">
                  {contact.phoneDisplay[locale]}
                </span>
              </a>
            </li>
            <li>
              <a
                href={contact.emailHref}
                className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <MailIcon width={18} height={18} />
                <span dir="ltr">{contact.email}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <SendIcon width={18} height={18} />
                <span dir="ltr">{`@${contact.telegramHandle}`}</span>
              </a>
            </li>
            <li>
              <a
                href={contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
              >
                <InstagramIcon width={18} height={18} />
                <span dir="ltr">{`@${contact.instagramHandle}`}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground/70">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
