import brandLogo from "@data/assets/brand/logo-on-dark.svg";
import Image from "next/image";
import Link from "next/link";
import { LinkButtons } from "@/components/shared/link-buttons";
import { Separator } from "@/components/ui/separator";
import type { Locale } from "@/i18n/locales";
import { home, hrefs, t, ui } from "@/lib/content";
import { navEntries } from "@/lib/navigation";

export function SiteFooter({ locale }: { locale: Locale }) {
  const contact = home.contact;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[auto_1fr]">
        <Link
          aria-label={t(ui.homeLabel, locale)}
          className="w-fit rounded-md focus-visible:outline-2 focus-visible:outline-highlight"
          href={hrefs.home(locale)}
          prefetch={false}
        >
          <Image alt="" className="h-20 w-auto" src={brandLogo} />
        </Link>
        <div className="flex min-w-0 flex-col gap-3 break-words text-sm">
          <p>{t(contact.address, locale)}</p>
          <p>
            <a
              className="underline-offset-4 hover:underline"
              href={`tel:${contact.phone.replace(/-/g, "")}`}
            >
              {contact.phone}
            </a>
            {" / "}
            <a
              className="underline-offset-4 hover:underline"
              href={`mailto:${contact.emails[1] ?? contact.emails[0]}`}
            >
              {contact.emails[1] ?? contact.emails[0]}
            </a>
          </p>
          <LinkButtons locale={locale} size="sm" variant="secondary" />
        </div>
      </div>
      <nav
        aria-label={t(ui.mainNavigation, locale)}
        className="mx-auto flex w-full max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 pb-8 text-sm sm:px-6"
      >
        {navEntries(locale)
          .flatMap((entry) => ("items" in entry ? entry.items : entry))
          .map((item) => (
            <Link
              className="underline-offset-4 hover:underline"
              href={item.href}
              key={item.href}
              prefetch={false}
            >
              {item.label}
            </Link>
          ))}
      </nav>
      <Separator className="bg-primary-foreground/20" />
      <p className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-primary-foreground/80 sm:px-6">
        © {new Date().getFullYear()} {t(ui.rights, locale)}
      </p>
    </footer>
  );
}
