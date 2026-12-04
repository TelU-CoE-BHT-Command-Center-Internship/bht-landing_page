import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/site-document";
import { LOCALES } from "@/i18n/locales";
import { pageLocale } from "@/i18n/page-locale";
import { siteMetadata, siteViewport } from "@/lib/metadata";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await pageLocale(params);
  return siteMetadata(locale);
}

export const viewport = siteViewport;

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await pageLocale(params);
  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
