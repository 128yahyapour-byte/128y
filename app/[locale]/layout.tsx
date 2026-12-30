import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Vazirmatn, Inter } from "next/font/google";
import "../globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";
import { ThemeProvider, themeInitScript } from "@/lib/theme";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { SITE_NAME, SITE_URL, personGraph } from "@/lib/seo";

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
  const ogImage = {
    url: `/${locale}/og.png`,
    width: 1200,
    height: 630,
    alt: t.hero.name,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: `%s | ${t.hero.name}`,
    },
    description: t.meta.description,
    keywords: t.meta.keywords,
    applicationName: SITE_NAME,
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
    authors: [{ name: t.hero.name, url: `${SITE_URL}/${locale}/` }],
    creator: t.hero.name,
    publisher: SITE_NAME,
    category: "business",
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        fa: "/fa/",
        en: "/en/",
        "x-default": "/fa/",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: SITE_NAME,
      url: `/${locale}/`,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [ogImage],
    },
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

  const jsonLd = personGraph(locale);

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`${vazir.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      {/* اسکریپت‌ها اسکریپت درون‌خطی ساده در ابتدای body هستند: اسکریپت تم پیش از
          رنگ‌آمیزی محتوا اجرا می‌شود و JSON-LD در body هم برای موتورهای جست‌وجو
          معتبر است. با next/script و به‌عنوان فرزند <html>، سرور آن‌ها را به
          <head> منتقل می‌کند ولی هیدریشن همان جای اول را انتظار دارد و مرورگر
          خطای هیدریشن (#418) می‌دهد. */}
      <body className="font-sans">
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          id="site-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <LocaleProvider locale={locale}>
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
            >
              {t.skip}
            </a>
            <Navbar />
            <main id="content">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
