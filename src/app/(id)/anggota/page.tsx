import type { Metadata } from "next";
import { MembersPage } from "@/components/pages/members-page";
import { hrefs, members, t, ui } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: pageAlternates("id", hrefs.members),
  title: t(members.heading, "id"),
  description: t(ui.membersPageDescription, "id"),
};

export default function IndonesianMembersPage() {
  return <MembersPage locale="id" />;
}
