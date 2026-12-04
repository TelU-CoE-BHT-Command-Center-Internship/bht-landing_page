import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfilePage } from "@/components/pages/profile-page";
import { pageLocale } from "@/i18n/page-locale";
import { hrefs, memberProfiles, t } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(memberProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/members/[slug]">): Promise<Metadata> {
  const locale = await pageLocale(params);
  const { slug } = await params;
  const profile = memberProfiles[slug];
  return {
    title: profile ? t(profile.name, locale) : undefined,
    alternates: pageAlternates(locale, (l) => hrefs.member(l, slug)),
  };
}

export default async function LocaleMemberProfilePage({
  params,
}: PageProps<"/[locale]/members/[slug]">) {
  const locale = await pageLocale(params);
  const { slug } = await params;
  if (!memberProfiles[slug]) notFound();
  return <ProfilePage locale={locale} slug={slug} />;
}
