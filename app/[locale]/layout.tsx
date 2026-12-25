import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Vazirmatn, Inter } from "next/font/google";
import "../globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";
import { ThemeProvider, themeInitScript } from "@/lib/theme";
import { AstryxProvider } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { contact } from "@/lib/data";
import { hasResumePdf } from "@/lib/resume";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === "en" ? en : fa;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: `%s | ${t.hero.name}`,
    },
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}/`,
      languages: { fa: "/fa/", en: "/en/" },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: t.hero.name,
    },
    twitter: { card: "summary", title: t.meta.title, description: t.meta.description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = locale === "en" ? en : fa;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hossein Yahyapour",
    alternateName: "حسین یحیی‌پور",
    url: `${SITE_URL}/${locale}/`,
    email: contact.email,
    telephone: "+989358424402",
    jobTitle: "Founder & Business Development Strategist",
    description: t.meta.description,
    knowsLanguage: ["fa", "en"],
    sameAs: [contact.telegramHref, contact.instagramHref],
  };

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`${vazir.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      {/* next/script beforeInteractive as an <html> child: SSR hoists these
          into <head> and client hydration matches — verified clean in CI. */}
      <Script
        id="theme-init"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: themeInitScript }}
      />
      <Script
        id="person-jsonld"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <body className="grain font-sans">
        {/* With scripting off, every reveal renders in its final state. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>[data-reveal]{opacity:1 !important;transform:none !important}</style>",
          }}
        />
        <ThemeProvider>
          <AstryxProvider>
            <LocaleProvider locale={locale}>
              <a
                href="#content"
                className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
              >
                {t.skip}
              </a>
              <Navbar hasResume={hasResumePdf} />
              <main id="content">{children}</main>
              <Footer />
            </LocaleProvider>
          </AstryxProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
