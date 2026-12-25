import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPostDate, getPost, getPostSlugs } from "@/lib/blog";
import { Mdx } from "@/components/mdx";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

// Only the posts that exist at build time are served; anything else is a 404.
export const dynamicParams = false;

function localeOf(raw: string): Locale {
  return raw === "en" ? "en" : "fa";
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = localeOf(raw);
  const post = getPost(slug, locale);
  if (!post) return {};
  const image = {
    url: `/${locale}/blog/${slug}/og.png`,
    width: 1200,
    height: 630,
    alt: post.title,
  };
  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/${locale}/blog/${slug}/`,
      languages: { fa: `/fa/blog/${slug}/`, en: `/en/blog/${slug}/` },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      publishedTime: post.date,
      url: `/${locale}/blog/${slug}/`,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = localeOf(raw);
  const t = locale === "en" ? en : fa;
  const post = getPost(slug, locale);
  if (!post) notFound();

  return (
    <PageTransition>
      <article className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <Reveal>
          <Link
            href={`/${locale}/blog/`}
            className="text-sm font-semibold text-accent hover:underline"
          >
            {t.blog.back}
          </Link>
          <h1 className="mt-4 text-balance text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-sm font-medium tabular-nums text-accent">
            <time dateTime={post.date}>
              {formatPostDate(post.date, locale)}
            </time>
          </p>
        </Reveal>
        <div className="mt-4">
          <Mdx source={post.body} />
        </div>
      </article>
    </PageTransition>
  );
}
