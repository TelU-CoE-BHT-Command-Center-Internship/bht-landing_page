import Image from "next/image";
import { Section } from "@/components/blocks/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import {
  domesticPartners,
  internationalPartners,
  type PartnerLogo,
} from "@/lib/assets";
import { home, t } from "@/lib/content";

function LogoGroup({ logos, title }: { logos: PartnerLogo[]; title: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 items-center gap-6 sm:grid-cols-4">
          {logos.map((logo) => (
            <li key={logo.name}>
              <Image
                alt={logo.name}
                className="mx-auto h-20 w-full object-contain"
                src={logo.image}
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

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

  return (
    <Section anchor={anchor} title={t(partners.heading, locale)} tone={tone}>
      <div className="grid gap-6 lg:grid-cols-[4fr_3fr]">
        <LogoGroup
          logos={domesticPartners}
          title={t(partners.domestic, locale)}
        />
        <LogoGroup
          logos={internationalPartners}
          title={t(partners.international, locale)}
        />
      </div>
    </Section>
  );
}
