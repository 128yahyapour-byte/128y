import { getPost, getPostSlugs } from "@/lib/blog";
import { renderOgImage } from "@/lib/og";
import type { Locale } from "@/lib/locales";

// A Route Handler in a folder named `og.png` so the static export keeps the
// file extension (GitHub Pages picks the image content type from it).
export const dynamic = "force-static";

export function generateStaticParams() {
  return getPostSlugs().flatMap((slug) => [
    { locale: "fa", slug },
    { locale: "en", slug },
  ]);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> }
) {
  const { locale: raw, slug } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const post = getPost(slug, locale);
  if (!post) throw new Error(`No post for slug "${slug}"`);
  return renderOgImage({
    title: post.title,
    subtitle: post.description,
    rtl: locale === "fa",
  });
}
