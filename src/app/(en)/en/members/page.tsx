import type { Metadata } from "next";
import { MembersPage } from "@/components/pages/members-page";
import { hrefs, members, t, ui } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: pageAlternates("en", hrefs.members),
  title: t(members.heading, "en"),
  description: t(ui.membersPageDescription, "en"),
};

export default function EnglishMembersPage() {
  return <MembersPage locale="en" />;
}
