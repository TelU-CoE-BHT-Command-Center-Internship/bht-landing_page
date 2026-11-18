import type { Metadata } from "next";
import { MembersPage } from "@/components/members/members-page";
import { t, ui } from "@/lib/content";

export const metadata: Metadata = {
  title: "Member",
  description: t(ui.membersPageDescription, "en"),
};

export default function EnglishMembersPage() {
  return <MembersPage locale="en" />;
}
