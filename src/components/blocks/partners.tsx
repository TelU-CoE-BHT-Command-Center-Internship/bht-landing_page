import Image from "next/image";
import { MarqueeRow } from "@/components/blocks/marquee-row";
import type { Locale } from "@/i18n/locales";
import { partnerLogos } from "@/lib/assets";
import { home, t } from "@/lib/content";
import { titleCase } from "@/lib/text";

// All partner logos in one full-width band that glides to the left, a dot between logos (the ribbon of the AILO site).
export function PartnersBlock({
  anchor,
  locale,
}: {
  anchor: string;
  locale: Locale;
  tone?: "plain" | "muted";
}) {
  const heading = titleCase(t(home.partners.heading, locale));

  return (
    <section
      aria-labelledby={`${anchor}-title`}
      className="bg-background pt-16 md:pt-20"
      id={anchor}
    >
      <div className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
        <h2
          className="text-2xl font-bold tracking-tight text-primary md:text-3xl"
          id={`${anchor}-title`}
        >
          {heading}
        </h2>
      </div>
      <div className="w-full bg-accent py-6">
        <MarqueeRow label={heading} speed={0.7}>
          {partnerLogos.map((logo) => (
            <div className="flex items-center gap-10 pr-10" key={logo.name}>
              <Image
                alt={logo.name}
                className="h-14 w-auto max-w-48 object-contain"
                src={logo.image}
              />
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-brand-red"
              />
            </div>
          ))}
        </MarqueeRow>
      </div>
    </section>
  );
}
