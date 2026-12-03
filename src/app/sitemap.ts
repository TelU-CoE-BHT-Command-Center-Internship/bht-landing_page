import { COE_BHT_SITE_URL } from "@configs/site";
import type { MetadataRoute } from "next";
import type { Locale } from "@/i18n/locales";
import { hrefs, memberProfiles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: ((locale: Locale) => string)[] = [
    hrefs.home,
    hrefs.members,
    ...Object.keys(memberProfiles).map(
      (slug) => (locale: Locale) => hrefs.member(locale, slug),
    ),
  ];
  const url = (path: string) => new URL(path, COE_BHT_SITE_URL).href;
  return pages.flatMap((href) => {
    const languages = { id: url(href("id")), en: url(href("en")) };
    return Object.values(languages).map((address) => ({
      url: address,
      alternates: { languages },
    }));
  });
}
