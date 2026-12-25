import type { Metadata } from "next";
import { MembersPage } from "@/components/pages/members-page";
import { pageLocale } from "@/i18n/page-locale";
import { hrefs, members, t, ui } from "@/lib/content";
import { linkPreview, pageAlternates } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/members">): Promise<Metadata> {
  const locale = await pageLocale(params);
  const title = t(members.heading, locale);
  const description = t(ui.membersPageDescription, locale);
  return {
    alternates: pageAlternates(locale, hrefs.members),
    title,
    description,
    openGraph: linkPreview(locale, {
      title,
      description,
      url: hrefs.members(locale),
    }),
  };
}

export default async function LocaleMembersPage({
  params,
}: PageProps<"/[locale]/members">) {
  const locale = await pageLocale(params);
  return <MembersPage locale={locale} />;
}
