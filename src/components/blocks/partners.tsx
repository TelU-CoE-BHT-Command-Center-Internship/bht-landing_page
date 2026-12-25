import { MARQUEE_SPEED } from "@configs/motion";
import Image from "next/image";
import { MarqueeRow } from "@/components/shared/marquee-row";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, partners, t, ui } from "@/lib/content";
import { titleCase } from "@/lib/text";

// All partner logos in one full-width band that glides to the left, plain logos with even spacing.
export function PartnersBlock({
  anchor,
  locale,
}: {
  anchor: string;
  locale: Locale;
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
        <MarqueeRow
          carouselLabel={t(ui.carouselLabel, locale)}
          label={heading}
          slideLabel={t(ui.slideLabel, locale)}
          speed={MARQUEE_SPEED.partners}
        >
          {partners.map((logo) => (
            <div className="flex items-center pr-16" key={logo.name}>
              <Image
                alt={logo.name}
                className="h-14 w-auto max-w-48 object-contain"
                sizes="192px"
                src={images[logo.image]}
              />
            </div>
          ))}
        </MarqueeRow>
      </div>
    </section>
  );
}
