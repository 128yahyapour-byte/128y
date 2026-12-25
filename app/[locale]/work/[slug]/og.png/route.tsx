import { ventures } from "@/lib/data";
import { renderOgImage } from "@/lib/og";
import type { Locale } from "@/lib/locales";

// A Route Handler in a folder named `og.png` so the static export keeps the
// file extension (GitHub Pages picks the image content type from it).
export const dynamic = "force-static";

export function generateStaticParams() {
  return ventures.flatMap((v) => [
    { locale: "fa", slug: v.slug },
    { locale: "en", slug: v.slug },
  ]);
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> }
) {
  const { locale: raw, slug } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const v = ventures.find((item) => item.slug === slug);
  if (!v) throw new Error(`No venture for slug "${slug}"`);
  return renderOgImage({
    title: locale === "en" ? v.nameEn : v.name,
    subtitle: v.desc[locale],
    rtl: locale === "fa",
  });
}
