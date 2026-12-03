import { ROUTES } from "@configs/routes";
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
  home: (locale: Locale) => ROUTES.home[locale],
  members: (locale: Locale) => ROUTES.members[locale],
  member: (locale: Locale, slug: string) => `${ROUTES.members[locale]}/${slug}`,
  nexus: (locale: Locale) => ROUTES.nexus[locale],
};

// The same page in the other language, for the language switch. Pages under a route keep their rest of the path.
export function alternatePath(pathname: string): string {
  for (const [name, route] of Object.entries(ROUTES)) {
    if (pathname === route.id) return route.en;
    if (pathname === route.en) return route.id;
    if (name === "home") continue;
    if (pathname.startsWith(`${route.id}/`))
      return route.en + pathname.slice(route.id.length);
    if (pathname.startsWith(`${route.en}/`))
      return route.id + pathname.slice(route.en.length);
  }
  return pathname.startsWith("/en")
    ? pathname.slice(3) || "/"
    : `/en${pathname}`;
}
