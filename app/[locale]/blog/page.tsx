import type { Metadata } from "next";
import Link from "next/link";
import { formatPostDate, getPosts } from "@/lib/blog";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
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
        <Reveal>
          <h1 className="text-balance text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {t.blog.title}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base font-light leading-8 text-muted-foreground">
            {t.blog.subtitle}
          </p>
        </Reveal>

        {posts.length === 0 ? (
          <Reveal>
            <p className="mt-10 max-w-2xl rounded-2xl border border-border bg-card p-6 text-sm font-light leading-8 text-muted-foreground shadow-card">
              {t.blog.empty}
            </p>
          </Reveal>
        ) : (
          <ul className="mt-10 grid gap-5">
            {posts.map((post, i) => (
              <li key={post.slug}>
                <Reveal delay={Math.min(i * 0.05, 0.25)}>
                  <Link href={`/${locale}/blog/${post.slug}/`} className="block">
                    <Card className="p-6 hover:border-accent/40">
                      <h2 className="text-lg font-semibold sm:text-xl">
                        {post.title}
                      </h2>
                      <p className="mt-1 text-xs font-medium tabular-nums text-accent">
                        <time dateTime={post.date}>
                          {formatPostDate(post.date, locale)}
                        </time>
                      </p>
                      <p className="mt-3 text-sm font-light leading-7 text-muted-foreground">
                        {post.description}
                      </p>
                    </Card>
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
