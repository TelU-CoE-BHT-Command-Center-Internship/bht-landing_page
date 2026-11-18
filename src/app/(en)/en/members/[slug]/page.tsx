import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfilePage } from "@/components/members/profile-page";
import { memberProfiles, t } from "@/lib/content";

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
  return { title: profile ? t(profile.name, "en") : undefined };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  if (!memberProfiles[slug]) notFound();
  return <ProfilePage locale="en" slug={slug} />;
}
