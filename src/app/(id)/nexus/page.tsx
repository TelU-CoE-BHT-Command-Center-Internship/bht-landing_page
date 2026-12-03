import type { Metadata } from "next";
import { NexusNotice } from "@/components/pages/nexus-notice";
import { t, ui } from "@/lib/content";

export const metadata: Metadata = {
  title: t(ui.nexusTitle, "id"),
  robots: { index: false },
};

export default function IdNexusPage() {
  return <NexusNotice locale="id" />;
}
