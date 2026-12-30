import { renderOgImage } from "@/lib/og";
import type { Locale } from "@/lib/locales";
import { dictOf } from "@/lib/seo";

// A Route Handler in a folder named `og.png` so the static export keeps the
// file extension (GitHub Pages picks the image content type from it).
export const dynamic = "force-static";

const sections = ["about", "experience", "projects", "contact", "blog"] as const;
type Section = (typeof sections)[number];

export function generateStaticParams() {
  return (["fa", "en"] as const).flatMap((locale) =>
    sections.map((section) => ({ locale, section }))
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; section: string }> }
) {
  const { locale: raw, section: rawSection } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const section = (
    sections.includes(rawSection as Section) ? rawSection : "about"
  ) as Section;
  const t = dictOf(locale);
  const copy =
    section === "blog"
      ? { title: t.blog.title, description: t.blog.description }
      : t.pageMeta[section];
  return renderOgImage({
    title: copy.title,
    subtitle: copy.description,
    rtl: locale === "fa",
  });
}
