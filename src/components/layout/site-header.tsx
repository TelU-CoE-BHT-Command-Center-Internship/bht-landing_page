import { COE_BHT_LINKS } from "@configs/site";
import brandLogo from "@data/assets/coe-bht-logo-on-dark.svg";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, hrefs, layout, t, ui } from "@/lib/content";
import { titleCase } from "@/lib/text";

type NavLink = { label: string; href: string };
type Entry = NavLink | { label: string; items: NavLink[] };

const triggerClass =
  "bg-transparent text-primary-foreground hover:bg-primary-foreground/10 focus:bg-primary-foreground/10 data-popup-open:bg-primary-foreground/10 data-open:bg-primary-foreground/10";

// Menu: the old site's entries in title case. Training/Seminar, Research and Community Service sit under one group, Activities.
export function SiteHeader({ locale }: { locale: Locale }) {
  const base = hrefs.home(locale);
  const link = (entry: { menu?: number; anchor?: string }): NavLink => ({
    label: titleCase(t(home.menu[entry.menu ?? 0], locale)),
    href: `${base}#${entry.anchor ?? "top"}`,
  });
  const entries: Entry[] = layout.nav.map((entry) =>
    entry.items
      ? { label: t(ui.activities, locale), items: entry.items.map(link) }
      : link(entry),
  );

  return (
    <header className="sticky top-0 z-50 border-t-4 border-b border-brand-red border-b-primary-foreground/10 bg-primary/75 text-primary-foreground backdrop-blur-md">
      <div className="flex h-16 w-full items-center gap-4 px-4 sm:px-6 lg:px-8">
        <a
          aria-label={t(ui.homeLabel, locale)}
          className="shrink-0"
          href={base}
        >
          <Image alt="" className="h-12 w-auto" priority src={brandLogo} />
        </a>

        <NavigationMenu
          aria-label={t(ui.mainNavigation, locale)}
          className="hidden max-w-none flex-1 justify-center xl:flex"
        >
          <NavigationMenuList>
            {entries.map((entry) =>
              "items" in entry ? (
                <NavigationMenuItem key={entry.label}>
                  <NavigationMenuTrigger className={triggerClass}>
                    {entry.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-56 gap-1">
                      {entry.items.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink render={<a href={item.href} />}>
                            {item.label}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={entry.href}>
                  <NavigationMenuLink
                    className={triggerClass}
                    render={<a href={entry.href} />}
                  >
                    {entry.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="ml-auto flex items-center gap-3">
          <LanguageToggle label={t(ui.languageLabel, locale)} locale={locale} />
          <Button
            className="hidden sm:inline-flex"
            nativeButton={false}
            render={<Link href={hrefs.nexus(locale)} prefetch={false} />}
            variant="secondary"
          >
            {t(ui.nexusLabel, locale)}
          </Button>
          <Separator
            className="hidden h-8 bg-primary-foreground/30 md:block"
            orientation="vertical"
          />
          <a
            className="hidden shrink-0 md:block"
            href={COE_BHT_LINKS.telkomUniversity[locale]}
            rel="noreferrer"
            target="_blank"
          >
            <Image
              alt={t(ui.telkomUniversity, locale)}
              className="h-9 w-auto"
              src={images["telu.png"]}
            />
          </a>
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  aria-label={t(ui.openMenu, locale)}
                  className="xl:hidden"
                  size="icon"
                  variant="ghost"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="px-4 pt-4">
                {t(ui.mainNavigation, locale)}
              </SheetTitle>
              <nav
                aria-label={t(ui.mainNavigation, locale)}
                className="flex flex-col gap-1 p-4"
              >
                {entries.map((entry) =>
                  "items" in entry ? (
                    <div className="flex flex-col gap-1" key={entry.label}>
                      <p className="px-3 pt-3 text-xs font-semibold tracking-wide text-muted-foreground">
                        {entry.label}
                      </p>
                      {entry.items.map((item) => (
                        <SheetClose
                          key={item.href}
                          render={
                            <Button
                              className="justify-start pl-6"
                              nativeButton={false}
                              render={<a href={item.href} />}
                              variant="ghost"
                            />
                          }
                        >
                          {item.label}
                        </SheetClose>
                      ))}
                    </div>
                  ) : (
                    <SheetClose
                      key={entry.href}
                      render={
                        <Button
                          className="justify-start"
                          nativeButton={false}
                          render={<a href={entry.href} />}
                          variant="ghost"
                        />
                      }
                    >
                      {entry.label}
                    </SheetClose>
                  ),
                )}
                <SheetClose
                  render={
                    <Button
                      className="mt-2"
                      nativeButton={false}
                      render={<Link href={hrefs.nexus(locale)} />}
                      variant="default"
                    />
                  }
                >
                  {t(ui.nexusLabel, locale)}
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
