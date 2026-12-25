import type { Metadata } from "next";
import { NexusNotice } from "@/components/pages/nexus-notice";
import { pageLocale } from "@/i18n/page-locale";
import { hrefs, t, ui } from "@/lib/content";
import { linkPreview } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/nexus">): Promise<Metadata> {
  const locale = await pageLocale(params);
  const title = t(ui.nexusTitle, locale);
  const description = t(ui.nexusBody, locale);
  return {
    title,
    description,
    openGraph: linkPreview(locale, {
      title,
      description,
      url: hrefs.nexus(locale),
    }),
    robots: { index: false },
  };
}

export default async function LocaleNexusPage({
  params,
}: PageProps<"/[locale]/nexus">) {
  const locale = await pageLocale(params);
  return <NexusNotice locale={locale} />;
}
