import type { Metadata } from "next";
import { NexusNotice } from "@/components/pages/nexus-notice";
import { pageLocale } from "@/i18n/page-locale";
import { t, ui } from "@/lib/content";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/nexus">): Promise<Metadata> {
  const locale = await pageLocale(params);
  return {
    title: t(ui.nexusTitle, locale),
    robots: { index: false },
  };
}

export default async function LocaleNexusPage({
  params,
}: PageProps<"/[locale]/nexus">) {
  const locale = await pageLocale(params);
  return <NexusNotice locale={locale} />;
}
