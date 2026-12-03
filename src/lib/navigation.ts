import type { Locale } from "@/i18n/locales";
import { home, hrefs, layout, t, ui } from "@/lib/content";
import { titleCase } from "@/lib/text";

export type NavLink = { label: string; href: string };
export type NavEntry = NavLink | { label: string; items: NavLink[] };

// Menu: the old site's entries in title case. Training/Seminar, Research and Community Service sit under one group, Activities.
export function navEntries(locale: Locale): NavEntry[] {
  const base = hrefs.home(locale);
  const link = (entry: { menu?: number; anchor?: string }): NavLink => ({
    label: titleCase(t(home.menu[entry.menu ?? 0], locale)),
    href: `${base}#${entry.anchor ?? "top"}`,
  });
  return layout.nav.map((entry) =>
    entry.items
      ? { label: t(ui.activities, locale), items: entry.items.map(link) }
      : link(entry),
  );
}
