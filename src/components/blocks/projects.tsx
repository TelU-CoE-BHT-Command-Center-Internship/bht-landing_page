import { CAROUSEL_DELAY_MS } from "@configs/motion";
import { cn } from "cn";
import Image from "next/image";
import { AutoCarousel } from "@/components/shared/auto-carousel";
import { Section } from "@/components/shared/section";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, t, ui } from "@/lib/content";

type Source = "research" | "community" | "news";

// A carousel of cards with a year badge, a title and labelled facts (funder, scheme, leader, team, partner).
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
        carouselLabel={t(ui.carouselLabel, locale)}
        delay={CAROUSEL_DELAY_MS.projects}
        label={t(data.heading, locale)}
        nextLabel={t(ui.carouselNext, locale)}
        prevLabel={t(ui.carouselPrevious, locale)}
        slideLabel={t(ui.slideLabel, locale)}
      >
        {data.items.map((project) => (
          <Card
            className={cn("h-full", project.image && "pt-0")}
            key={`${project.title.en}-${project.title.id}`}
          >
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
                {project.fields.map((field) => (
                  <div
                    className="contents"
                    key={`${field.label.en}-${field.label.id}-${field.value.en}`}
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
