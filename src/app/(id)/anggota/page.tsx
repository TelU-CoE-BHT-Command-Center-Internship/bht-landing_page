import type { Metadata } from "next";
import { MembersPage } from "@/components/members/members-page";
import { t, ui } from "@/lib/content";

export const metadata: Metadata = {
  title: "Anggota",
  description: t(ui.membersPageDescription, "id"),
};

export default function IndonesianMembersPage() {
  return <MembersPage locale="id" />;
}
