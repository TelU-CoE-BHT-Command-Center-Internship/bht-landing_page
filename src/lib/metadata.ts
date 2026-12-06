import {
  COE_BHT_SITE_URL,
  OPEN_GRAPH_LOCALES,
  SITE_TITLE_SUFFIX,
  THEME_COLOR,
} from "@configs/site";
import type { Metadata, Viewport } from "next";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, hrefs, layout, t, ui } from "@/lib/content";

// Search and link preview data shared by every page of one language.
export function siteMetadata(locale: Locale): Metadata {
  const { src, width, height } = images[layout.previewImage];
  const siteName = t(ui.siteName, locale);
  const description = t(home.about.paragraphs[1], locale);
  return {
    metadataBase: new URL(COE_BHT_SITE_URL),
    title: {
      default: siteName,
      template: `%s | ${SITE_TITLE_SUFFIX}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName,
      title: siteName,
      description,
      url: hrefs.home(locale),
      locale: OPEN_GRAPH_LOCALES[locale],
      images: [{ url: src, width, height }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Browser settings shared by every page.
export const siteViewport: Viewport = {
  colorScheme: "light",
  themeColor: THEME_COLOR,
};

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
