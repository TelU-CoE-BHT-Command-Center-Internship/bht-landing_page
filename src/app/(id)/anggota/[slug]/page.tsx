import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfilePage } from "@/components/pages/profile-page";
import { hrefs, memberProfiles, t } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(memberProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = memberProfiles[slug];
  return {
    title: profile ? t(profile.name, "id") : undefined,
    alternates: pageAlternates("id", (l) => hrefs.member(l, slug)),
  };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  if (!memberProfiles[slug]) notFound();
  return <ProfilePage locale="id" slug={slug} />;
}
