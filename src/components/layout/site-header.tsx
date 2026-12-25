import { COE_BHT_LINKS } from "@configs/site";
import brandLogo from "@data/assets/brand/logo-on-dark.svg";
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
import { hrefs, t, ui } from "@/lib/content";
import { navEntries } from "@/lib/navigation";

const triggerClass =
  "bg-transparent font-medium text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground focus:bg-primary-foreground/10 focus:text-primary-foreground focus-visible:ring-highlight/80 focus-visible:outline-highlight data-popup-open:bg-primary-foreground/15 data-popup-open:hover:bg-primary-foreground/15 data-popup-open:text-primary-foreground data-open:bg-primary-foreground/15 data-open:hover:bg-primary-foreground/15 data-open:focus:bg-primary-foreground/15 data-open:text-primary-foreground";

export function SiteHeader({ locale }: { locale: Locale }) {
  const base = hrefs.home(locale);
  const entries = navEntries(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-primary/75 text-primary-foreground backdrop-blur-md">
      <div className="flex h-16 w-full items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          aria-label={t(ui.homeLabel, locale)}
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-highlight"
          href={base}
          prefetch={false}
        >
          <Image alt="" className="h-12 w-auto" priority src={brandLogo} />
        </Link>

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
                          <NavigationMenuLink
                            render={<Link href={item.href} prefetch={false} />}
                          >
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
                    render={<Link href={entry.href} prefetch={false} />}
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
            className="hidden focus-visible:border-highlight focus-visible:ring-highlight/80 sm:inline-flex"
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
            className="hidden shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-highlight md:block"
            href={COE_BHT_LINKS.telkomUniversity[locale]}
            rel="noreferrer"
            target="_blank"
          >
            <Image
              alt={t(ui.telkomUniversity, locale)}
              className="h-9 w-auto"
              src={images["university-logo-white.png"]}
            />
          </a>
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  aria-label={t(ui.openMenu, locale)}
                  className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:border-highlight focus-visible:ring-highlight/80 xl:hidden"
                  size="icon"
                  variant="ghost"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent closeLabel={t(ui.closeMenu, locale)} side="right">
              <SheetTitle className="px-4 pt-4">
                {t(ui.mainNavigation, locale)}
              </SheetTitle>
              <nav
                aria-label={t(ui.mainNavigation, locale)}
                className="flex min-h-0 flex-col gap-1 overflow-y-auto p-4"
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
                          nativeButton={false}
                          render={
                            <Button
                              className="justify-start pl-6"
                              nativeButton={false}
                              render={
                                <Link href={item.href} prefetch={false} />
                              }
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
                      nativeButton={false}
                      render={
                        <Button
                          className="justify-start"
                          nativeButton={false}
                          render={<Link href={entry.href} prefetch={false} />}
                          variant="ghost"
                        />
                      }
                    >
                      {entry.label}
                    </SheetClose>
                  ),
                )}
                <SheetClose
                  nativeButton={false}
                  render={
                    <Button
                      className="mt-2"
                      nativeButton={false}
                      render={
                        <Link href={hrefs.nexus(locale)} prefetch={false} />
                      }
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
