import Image from "next/image";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, t } from "@/lib/content";

export function AboutBlock({
  anchor,
  locale,
  tone,
}: {
  anchor: string;
  locale: Locale;
  tone?: "plain" | "muted";
}) {
  const about = home.about;

  return (
    <Section anchor={anchor} title={t(about.heading, locale)} tone={tone}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,18rem)_1fr]">
        <Image
          alt={t(home.contact.name, locale)}
          className="mx-auto h-auto w-full max-w-xs"
          src={images["logo-badge.svg"]}
        />
        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardContent>
              <dl className="grid gap-4 sm:grid-cols-[10rem_1fr]">
                {about.facts.map((fact) => (
                  <div className="contents" key={fact.label.en}>
                    <dt className="font-semibold text-primary">
                      {t(fact.label, locale)}
                    </dt>
                    <dd>
                      {"list" in fact && fact.list ? (
                        <ul className="flex flex-wrap gap-2">
                          {fact.list.map((item) => (
                            <li className="max-w-full" key={item.en}>
                              <Badge
                                className="h-auto max-w-full whitespace-normal py-1 text-left"
                                variant="secondary"
                              >
                                {t(item, locale)}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        t(fact.value, locale)
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {about.paragraphs.map((paragraph) => (
          <p
            className="leading-relaxed text-muted-foreground"
            key={paragraph.en}
          >
            {t(paragraph, locale)}
          </p>
        ))}
      </div>
    </Section>
  );
}
