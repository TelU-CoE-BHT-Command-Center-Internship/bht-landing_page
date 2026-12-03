import type { Metadata } from "next";
import { MembersPage } from "@/components/pages/members-page";
import { hrefs, t, ui } from "@/lib/content";
import { pageAlternates } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: pageAlternates("id", hrefs.members),
  title: "Anggota",
  description: t(ui.membersPageDescription, "id"),
};

export default function IndonesianMembersPage() {
  return <MembersPage locale="id" />;
}
