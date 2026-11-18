import { SHOW_FUNDING } from "@configs/site";
import Image from "next/image";
import { AutoCarousel } from "@/components/blocks/auto-carousel";
import { Section } from "@/components/blocks/section";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, t } from "@/lib/content";

type Source = "research" | "community";

// A carousel of cards with a year badge, a title and labelled facts (funder, scheme, leader, team, partner).
// Funding amounts are hidden when SHOW_FUNDING is false.
export function ProjectsBlock({
  anchor,
  locale,
  source,
  tone = "plain",
}: {
  anchor: string;
  locale: Locale;
  source: Source;
  tone?: "plain" | "muted";
}) {
  const data = home[source];

  return (
    <Section anchor={anchor} title={t(data.heading, locale)} tone={tone}>
      <AutoCarousel
        basis={
          data.items.length > 1
            ? "basis-[calc(100%-32px)] lg:basis-[calc(50%-16px)]"
            : "basis-[calc(100%-32px)]"
        }
        delay={6000}
        label={t(data.heading, locale)}
      >
        {data.items.map((project) => (
          <Card className="h-full overflow-hidden pt-0" key={project.title.en}>
            {project.image ? (
              <AspectRatio ratio={16 / 7}>
                <Image
                  alt=""
                  aria-hidden="true"
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  src={images[project.image]}
                />
              </AspectRatio>
            ) : null}
            <CardHeader>
              {project.year ? (
                <Badge className="w-fit" variant="secondary">
                  {t(project.year, locale)}
                </Badge>
              ) : null}
              <CardTitle className="leading-snug">
                {t(project.title, locale)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[9rem_1fr]">
                {project.fields
                  .filter((field) => SHOW_FUNDING || field.label.en !== "Fund")
                  .map((field) => (
                    <div
                      className="contents"
                      key={`${field.label.en}-${field.value.en}`}
                    >
                      <dt className="font-semibold text-primary">
                        {t(field.label, locale)}
                      </dt>
                      <dd className="text-muted-foreground">
                        {t(field.value, locale)}
                      </dd>
                    </div>
                  ))}
              </dl>
            </CardContent>
          </Card>
        ))}
      </AutoCarousel>
    </Section>
  );
}
