import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/layout/site-document";
import { home, t, ui } from "@/lib/content";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: t(ui.siteName, "id"), template: "%s | CoE BHT" },
  description: t(home.about.paragraphs[1], "id"),
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#08285c",
};

export default function IdLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="id">{children}</SiteDocument>;
}
