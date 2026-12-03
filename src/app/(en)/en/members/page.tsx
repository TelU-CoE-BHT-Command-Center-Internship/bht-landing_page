import type { Metadata } from "next";
import { MembersPage } from "@/components/pages/members-page";
import { hrefs, t, ui } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: pageAlternates("en", hrefs.members),
  title: "Member",
  description: t(ui.membersPageDescription, "en"),
};

export default function EnglishMembersPage() {
  return <MembersPage locale="en" />;
}
