"use client";

import { Languages } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LOCALES, type Locale } from "@/i18n/locales";
import { alternatePath } from "@/lib/content";

// A segmented switch, ID and EN, with a language icon. Choosing the other side opens the same page in that language.
export function LanguageToggle({
  label,
  locale,
}: {
  label: string;
  locale: Locale;
}) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex items-center gap-2 text-primary-foreground">
      <Languages aria-hidden="true" className="size-4 opacity-80" />
      <ToggleGroup
        aria-label={label}
        className="rounded-full border border-primary-foreground/30 p-0.5"
        onValueChange={(value) => {
          const next = value[0] as Locale | undefined;
          if (next && next !== locale) router.push(alternatePath(pathname));
        }}
        spacing={0}
        value={[locale]}
      >
        {LOCALES.map((code) => (
          <ToggleGroupItem
            className="h-7 rounded-full! px-3 text-xs font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:border-highlight focus-visible:ring-highlight/80 aria-pressed:bg-primary-foreground aria-pressed:text-primary"
            key={code}
            lang={code}
            size="sm"
            value={code}
          >
            {code.toUpperCase()}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
