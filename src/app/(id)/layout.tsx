import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/site-document";
import { siteMetadata, siteViewport } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = siteMetadata("id");

export const viewport = siteViewport;

export default function IdLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="id">{children}</SiteDocument>;
}
