import Image from "next/image";
import { MarqueeRow } from "@/components/blocks/marquee-row";
import { Section } from "@/components/blocks/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { partnerRows } from "@/lib/assets";
import { home, t, ui } from "@/lib/content";

const rowLabel = {
  universities: ui.partnersUniversities,
  hospitals: ui.partnersHospitals,
};

// Partners in rows by kind (universities, hospitals and associations). Each row glides on its own, the first to the left, the
// next to the right, and so on. A badge on each logo keeps the old site's split into domestic and international.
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
      <div className="flex flex-col gap-8">
        {partnerRows.map((row, rowIndex) => (
          <div className="flex flex-col gap-3" key={row.id}>
            <h3 className="text-lg font-semibold text-primary">
              {t(rowLabel[row.id], locale)}
            </h3>
            <MarqueeRow
              direction={rowIndex % 2 === 0 ? "left" : "right"}
              label={t(rowLabel[row.id], locale)}
              speed={rowIndex % 2 === 0 ? 0.8 : 0.6}
            >
              {row.logos.map((logo) => (
                <Card className="h-full" key={logo.name}>
                  <CardContent className="flex h-full flex-col items-center justify-between gap-4">
                    <Image
                      alt={logo.name}
                      className="h-24 w-full object-contain"
                      src={logo.image}
                    />
                    <Badge variant="outline">
                      {t(
                        partners[
                          logo.group === "domestic"
                            ? "domestic"
                            : "international"
                        ],
                        locale,
                      )}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </MarqueeRow>
          </div>
        ))}
      </div>
    </Section>
  );
}
