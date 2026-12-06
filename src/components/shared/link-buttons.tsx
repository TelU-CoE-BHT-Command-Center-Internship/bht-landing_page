import { COE_BHT_LINKS } from "@configs/site";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/locales";
import { brandIcons } from "@/lib/assets";
import { home, t, ui } from "@/lib/content";

// Instagram, WhatsApp and the university page, each with its logo in the site blue. Used in the footer and in the contact block.
export function LinkButtons({
  locale,
  size = "default",
  variant = "outline",
}: {
  locale: Locale;
  size?: "default" | "sm";
  variant?: "outline" | "secondary";
}) {
  const contact = home.contact;
  const links = [
    {
      key: "instagram",
      href: contact.instagram,
      label: t(ui.instagramLabel, locale),
      icon: brandIcons.instagram,
      iconClass: "size-4",
    },
    {
      key: "whatsapp",
      href: contact.whatsapp,
      label: t(ui.whatsappLabel, locale),
      icon: brandIcons.whatsapp,
      iconClass: "size-4",
    },
    {
      key: "university",
      href: COE_BHT_LINKS.telkomUniversity[locale],
      label: t(ui.universityPage, locale),
      icon: brandIcons.university,
      iconClass: "h-4 w-auto",
    },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Button
          className={
            variant === "secondary"
              ? "focus-visible:border-highlight focus-visible:ring-highlight/80"
              : undefined
          }
          key={link.key}
          nativeButton={false}
          render={<a href={link.href} rel="noreferrer" target="_blank" />}
          size={size}
          variant={variant}
        >
          <Image
            alt=""
            aria-hidden="true"
            className={link.iconClass}
            data-icon="inline-start"
            src={link.icon}
          />
          {link.label}
        </Button>
      ))}
    </div>
  );
}
