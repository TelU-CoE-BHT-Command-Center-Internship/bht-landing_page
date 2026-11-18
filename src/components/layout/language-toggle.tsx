"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/locales";
import { alternatePath } from "@/lib/content";

// Switches to the same page in the other language: a link, so it needs no state of its own.
export function LanguageToggle({
  label,
  locale,
}: {
  label: string;
  locale: Locale;
}) {
  const pathname = usePathname();
  const other = alternatePath(pathname);
  const options: { code: Locale; text: string; href: string }[] = [
    { code: "id", text: "ID", href: locale === "id" ? pathname : other },
    { code: "en", text: "EN", href: locale === "en" ? pathname : other },
  ];

  return (
    <nav aria-label={label} className="flex items-center gap-1">
      {options.map((option) => (
        <Button
          aria-current={option.code === locale ? "true" : undefined}
          key={option.code}
          nativeButton={false}
          render={
            <Link hrefLang={option.code} href={option.href} prefetch={false} />
          }
          size="sm"
          variant={option.code === locale ? "secondary" : "ghost"}
        >
          {option.text}
        </Button>
      ))}
    </nav>
  );
}
