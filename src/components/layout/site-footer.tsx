import { COE_BHT_LINKS } from "@configs/site";
import brandLogo from "@data/assets/coe-bht-logo-on-dark.svg";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Locale } from "@/i18n/locales";
import { home, hrefs, t, ui } from "@/lib/content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const contact = home.contact;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[auto_1fr]">
        <Link aria-label={t(ui.homeLabel, locale)} href={hrefs.home(locale)}>
          <Image alt="" className="h-20 w-auto" src={brandLogo} />
        </Link>
        <div className="flex flex-col gap-3 text-sm">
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
          <div className="flex flex-wrap gap-2">
            <Button
              nativeButton={false}
              render={
                <a href={contact.instagram} rel="noreferrer" target="_blank" />
              }
              size="sm"
              variant="secondary"
            >
              {t(ui.instagramLabel, locale)}
            </Button>
            <Button
              nativeButton={false}
              render={
                <a href={contact.whatsapp} rel="noreferrer" target="_blank" />
              }
              size="sm"
              variant="secondary"
            >
              {t(ui.whatsappLabel, locale)}
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href={COE_BHT_LINKS.telkomUniversity[locale]}
                  rel="noreferrer"
                  target="_blank"
                />
              }
              size="sm"
              variant="secondary"
            >
              {t(ui.telkomUniversity, locale)}
            </Button>
          </div>
        </div>
      </div>
      <Separator className="bg-primary-foreground/20" />
      <p className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-primary-foreground/80 sm:px-6">
        © {new Date().getFullYear()} {t(ui.rights, locale)}
      </p>
    </footer>
  );
}
