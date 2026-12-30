import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/lib/locales";
import fa from "@/lib/dictionaries/fa";
import en from "@/lib/dictionaries/en";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;
  return pageMetadata({
    locale,
    path: "contact/",
    title: t.pageMeta.contact.title,
    description: t.pageMeta.contact.description,
    image: `/${locale}/og/contact/og.png`,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (raw === "en" ? "en" : "fa") as Locale;
  const t = locale === "en" ? en : fa;

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
      <JsonLd
        data={breadcrumbLd(locale, [{ name: t.nav.contact, path: "contact/" }])}
      />
      <JsonLd data={faqLd} />
      <SectionHeader as="h1" title={t.contact.title} subtitle={t.contact.subtitle} />
      <ContactForm />

      {/* FAQ: short, factual answers — also marked up as FAQPage above */}
      <section className="mt-20">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {t.faq.title}
        </h2>
        <p className="mt-2 text-sm font-light text-muted-foreground sm:text-base">
          {t.faq.subtitle}
        </p>
        <div className="mt-8 space-y-4">
          {t.faq.items.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(i * 0.05, 0.2)}>
              <details className="group rounded-xl border border-border bg-card p-5 shadow-card">
                <summary className="cursor-pointer list-none text-base font-bold marker:content-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm font-light leading-7 text-muted-foreground">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

