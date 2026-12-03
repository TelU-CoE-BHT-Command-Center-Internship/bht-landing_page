import type { Metadata } from "next";
import { NexusNotice } from "@/components/pages/nexus-notice";
import { t, ui } from "@/lib/content";

export const metadata: Metadata = {
  title: t(ui.nexusTitle, "en"),
  robots: { index: false },
};

export default function EnNexusPage() {
  return <NexusNotice locale="en" />;
}
