import Image from "next/image";
import { AutoCarousel } from "@/components/blocks/auto-carousel";
import { Section } from "@/components/blocks/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { domesticPartners, internationalPartners } from "@/lib/assets";
import { home, t } from "@/lib/content";

// All partner logos in one moving carousel, each marked as domestic or international.
export function PartnersBlock({
  anchor,
  locale,
  tone,
}: {
  anchor: string;
  locale: Locale;
  tone?: "plain" | "muted";
}) {
  const partners = home.partners;
  const logos = [
    ...domesticPartners.map((logo) => ({
      ...logo,
      group: t(partners.domestic, locale),
    })),
    ...internationalPartners.map((logo) => ({
      ...logo,
      group: t(partners.international, locale),
    })),
  ];

  return (
    <Section anchor={anchor} title={t(partners.heading, locale)} tone={tone}>
      <AutoCarousel
        basis="basis-1/2 sm:basis-1/3 lg:basis-1/4"
        delay={2800}
        label={t(partners.heading, locale)}
      >
        {logos.map((logo) => (
          <Card className="h-full" key={logo.name}>
            <CardContent className="flex h-full flex-col items-center justify-between gap-4">
              <Image
                alt={logo.name}
                className="h-24 w-full object-contain"
                src={logo.image}
              />
              <Badge variant="outline">{logo.group}</Badge>
            </CardContent>
          </Card>
        ))}
      </AutoCarousel>
    </Section>
  );
}
