import type { Metadata } from "next";
import Link from "next/link";
import { formatPostDate, getPosts } from "@/lib/blog";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { sectionIndex } from "@/lib/utils";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

function localeOf(raw: string): Locale {
  return raw === "en" ? "en" : "fa";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = localeOf(raw);
  const t = locale === "en" ? en : fa;
  return {
    title: t.blog.title,
    description: t.blog.description,
    alternates: {
      canonical: `/${locale}/blog/`,
      languages: { fa: "/fa/blog/", en: "/en/blog/" },
    },
    openGraph: {
      title: t.blog.title,
      description: t.blog.description,
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      url: `/${locale}/blog/`,
    },
    twitter: {
      card: "summary",
      title: t.blog.title,
      description: t.blog.description,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = localeOf(raw);
  const t = locale === "en" ? en : fa;
  const posts = getPosts(locale);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <SectionHeader
          index={sectionIndex(1, locale)}
          title={t.blog.title}
          subtitle={t.blog.subtitle}
        />

        {posts.length === 0 ? (
          <Reveal>
            <p className="max-w-2xl rounded-2xl border border-border bg-card p-6 text-sm font-light leading-8 text-muted-foreground shadow-card">
              {t.blog.empty}
            </p>
          </Reveal>
        ) : (
          <ul className="grid gap-5">
            {posts.map((post, i) => (
              <li key={post.slug}>
                <Reveal delay={Math.min(i * 0.05, 0.25)}>
                  <Link
                    href={`/${locale}/blog/${post.slug}/`}
                    className="group block rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lift"
                  >
                    <p className="numeral text-xs font-medium text-accent">
                      <time dateTime={post.date}>
                        {formatPostDate(post.date, locale)}
                      </time>
                    </p>
                    <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm font-light leading-7 text-muted-foreground">
                      {post.description}
                    </p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PageTransition>
  );
}
