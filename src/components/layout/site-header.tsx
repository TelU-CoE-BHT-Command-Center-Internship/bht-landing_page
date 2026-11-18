import brandLogo from "@data/assets/coe-bht-logo-on-dark.svg";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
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

// Menu: the old site's eight entries, each pointing at the block with that anchor.
export function SiteHeader({ locale }: { locale: Locale }) {
  const base = hrefs.home(locale);
  const items = layout.nav.map((entry) => ({
    label: t(home.menu[entry.menu], locale),
    href: `${base}#${entry.anchor}`,
  }));

  return (
    <header className="sticky top-0 z-50 border-t-4 border-brand-red bg-primary text-primary-foreground">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link
          aria-label={t(ui.homeLabel, locale)}
          className="shrink-0"
          href={base}
        >
          <Image alt="" className="h-14 w-auto" priority src={brandLogo} />
        </Link>

        <NavigationMenu
          className="hidden max-w-none flex-1 justify-center xl:flex"
          aria-label={t(ui.mainNavigation, locale)}
        >
          <NavigationMenuList>
            {items.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink
                  className="text-primary-foreground hover:bg-primary-foreground/10 focus:bg-primary-foreground/10"
                  render={<a href={item.href} />}
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="ml-auto flex items-center gap-2">
          <LanguageToggle label={t(ui.languageLabel, locale)} locale={locale} />
          <Button
            className="hidden sm:inline-flex"
            nativeButton={false}
            render={<Link href={hrefs.nexus(locale)} prefetch={false} />}
            variant="secondary"
          >
            {t(ui.nexusLabel, locale)}
          </Button>
          <Image
            alt={t(ui.telkomUniversity, locale)}
            className="hidden h-10 w-auto rounded-md bg-white p-1 sm:block"
            src={images["telu.png"]}
          />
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
                {items.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={
                      <Button
                        className="justify-start"
                        nativeButton={false}
                        render={<a href={item.href} />}
                        variant="ghost"
                      />
                    }
                  >
                    {item.label}
                  </SheetClose>
                ))}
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
