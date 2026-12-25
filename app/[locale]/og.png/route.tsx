import { renderOgImage } from "@/lib/og";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";

// A Route Handler in a folder named `og.png` so the static export keeps the
// file extension (GitHub Pages picks the image content type from it).
export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;
  return renderOgImage({
    title: t.hero.name,
    subtitle: t.hero.kicker,
    rtl: locale === "fa",
  });
}
