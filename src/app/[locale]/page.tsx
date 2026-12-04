import type { Metadata } from "next";
import { HomePage } from "@/components/blocks/registry";
import { pageLocale } from "@/i18n/page-locale";
import { hrefs } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await pageLocale(params);
  return {
    alternates: pageAlternates(locale, hrefs.home),
  };
}

export default async function LocaleHomePage({
  params,
}: PageProps<"/[locale]">) {
  const locale = await pageLocale(params);
  return <HomePage locale={locale} />;
}
