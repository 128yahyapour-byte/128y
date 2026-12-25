"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { monogram } from "@/lib/data";
import { cn, withBase } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DownloadIcon, MailIcon } from "@/components/ui/icons";
import { LocaleSwitch } from "@/components/locale-switch";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Sticky editorial header: monogram, the reading routes, and the two tools
 * every visitor needs (language, theme). On small screens the routes move into
 * a full-height sheet — the header itself never wraps or scrolls sideways.
 */
export function Navbar({ hasResume = false }: { hasResume?: boolean }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet on navigation, on Escape, and lock the page behind it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = [
    { key: "about", href: `/${locale}/about/`, label: t.nav.about },
    { key: "experience", href: `/${locale}/experience/`, label: t.nav.experience },
    { key: "projects", href: `/${locale}/projects/`, label: t.nav.projects },
    { key: "blog", href: `/${locale}/blog/`, label: t.nav.blog },
    { key: "contact", href: `/${locale}/contact/`, label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    const norm = (p: string) => p.replace(/\/+$/, "") || "/";
    return norm(pathname) === norm(href) || norm(pathname).startsWith(norm(href) + "/");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label={t.a11y.mainNav}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5"
      >
        <Link
          href={`/${locale}/`}
          className="group flex items-center gap-3 whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-lg border border-border bg-card text-sm font-semibold tracking-tight transition-colors group-hover:border-accent group-hover:text-accent"
          >
            {monogram.initials[locale]}
          </span>
          <span className="text-base font-semibold tracking-tight">
            {t.hero.name}
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative rounded-md px-4 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
              {isActive(link.href) ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-0 h-px bg-accent"
                />
              ) : null}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="max-sm:hidden">
            <LocaleSwitch />
          </span>
          <span className="max-sm:hidden">
            <ThemeToggle />
          </span>
          {hasResume && (
            <Button
              href="/resume.pdf"
              download
              variant="ghost"
              size="md"
              className="max-lg:hidden"
            >
              <DownloadIcon width={18} height={18} />
              {t.nav.resume}
            </Button>
          )}
          <span className="max-sm:hidden">
            <Button href={`/${locale}/contact/`} variant="primary" size="md">
              {t.nav.contact}
            </Button>
          </span>

          {/* Sheet trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-accent lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300",
                  open && "translate-y-[5.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 top-[5.5px] h-px bg-current transition-opacity duration-200",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300",
                  open && "-translate-y-[5.5px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-border bg-background lg:hidden"
          >
            <div className="mx-auto max-w-6xl px-5 py-6">
              <ul className="divide-y divide-border">
                {links.map((link, i) => (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 text-lg font-medium transition-colors",
                        isActive(link.href) ? "text-accent" : "text-foreground"
                      )}
                    >
                      {link.label}
                      <span className="numeral text-xs text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2">
                <LocaleSwitch />
                <ThemeToggle />
                {hasResume && (
                  <a
                    href={withBase("/resume.pdf")}
                    download
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <DownloadIcon width={18} height={18} />
                    {t.nav.resume}
                  </a>
                )}
              </div>

              <Button
                href={`/${locale}/contact/`}
                size="lg"
                className="mt-4 w-full"
              >
                <MailIcon width={18} height={18} />
                {t.nav.contact}
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
