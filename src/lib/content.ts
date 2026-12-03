import home from "@data/content/home.json";
import profiles from "@data/content/member-profiles.json";
import members from "@data/content/members.json";
import partners from "@data/content/partners.json";
import ui from "@data/content/ui.json";
import layout from "@data/layout/home.json";
import type { Locale } from "@/i18n/locales";

// Every text in data/content is a pair { en, id }. en is the old CoE BHT site word for word, id is the Indonesian translation.
export type L = { en: string; id: string };

export const t = (text: L, locale: Locale): string => text[locale];

export type Field = { label: L; value: L };
export type Project = { year: L | null; title: L; fields: Field[] };
export type MemberRow = (typeof members.rows)[number];
export type Profile = {
  name: L;
  roles: L[];
  links: {
    scholar: string | null;
    sinta: string | null;
    linkedin: string | null;
  };
  tables: { title: L; rows: L[][] }[];
};

export const memberProfiles = profiles as Record<string, Profile>;
export { home, layout, members, partners, ui };

export const hrefs = {
  home: (locale: Locale) => (locale === "id" ? "/" : "/en"),
  members: (locale: Locale) => (locale === "id" ? "/anggota" : "/en/members"),
  member: (locale: Locale, slug: string) =>
    locale === "id" ? `/anggota/${slug}` : `/en/members/${slug}`,
  nexus: (locale: Locale) => (locale === "id" ? "/nexus" : "/en/nexus"),
};

// The same page in the other language, for the language switch.
export function alternatePath(pathname: string): string {
  if (pathname === "/") return "/en";
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/members"))
    return pathname.replace("/en/members", "/anggota");
  if (pathname.startsWith("/anggota"))
    return pathname.replace("/anggota", "/en/members");
  if (pathname === "/en/nexus") return "/nexus";
  if (pathname === "/nexus") return "/en/nexus";
  return pathname.startsWith("/en")
    ? pathname.slice(3) || "/"
    : `/en${pathname}`;
}
