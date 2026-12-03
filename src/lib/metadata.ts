import { COE_BHT_SITE_URL } from "@configs/site";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, layout, t, ui } from "@/lib/content";

// Search and link preview data shared by every page of one language.
export function siteMetadata(locale: Locale): Metadata {
  const { src, width, height } = images[layout.previewImage];
  return {
    metadataBase: new URL(COE_BHT_SITE_URL),
    title: { default: t(ui.siteName, locale), template: "%s | CoE BHT" },
    description: t(home.about.paragraphs[1], locale),
    openGraph: {
      type: "website",
      siteName: t(ui.siteName, locale),
      locale: locale === "id" ? "id_ID" : "en_US",
      images: [{ url: src, width, height }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// The canonical address of a page and its twin in the other language.
export function pageAlternates(
  locale: Locale,
  href: (locale: Locale) => string,
): Metadata["alternates"] {
  return {
    canonical: href(locale),
    languages: { id: href("id"), en: href("en") },
  };
}
