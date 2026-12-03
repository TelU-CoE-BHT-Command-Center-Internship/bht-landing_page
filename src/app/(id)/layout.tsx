import type { Metadata, Viewport } from "next";
import { SiteDocument } from "@/components/layout/site-document";
import { siteMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("id");

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#08285c",
};

export default function IdLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="id">{children}</SiteDocument>;
}
