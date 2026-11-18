import Image from "next/image";
import { Section } from "@/components/blocks/section";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, t, ui } from "@/lib/content";

type GalleryItem = (typeof home.training.items)[number];

function Poster({ item, locale }: { item: GalleryItem; locale: Locale }) {
  const title = t(item.title, locale);

  return (
    <Dialog>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <Badge className="w-fit" variant="outline">
            {t(item.status, locale)}
          </Badge>
        </CardHeader>
        <CardContent>
          <DialogTrigger
            render={<Button className="h-auto w-full p-0" variant="ghost" />}
            aria-label={`${t(ui.posterOpen, locale)}: ${title}`}
          >
            <AspectRatio className="w-full" ratio={1}>
              <Image
                alt={title}
                className="rounded-lg object-cover"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                src={images[item.poster]}
              />
            </AspectRatio>
          </DialogTrigger>
        </CardContent>
      </Card>
      <DialogContent className="sm:max-w-3xl">
        <DialogTitle>{title}</DialogTitle>
        <Image
          alt={title}
          className="mx-auto h-auto max-h-[75vh] w-auto rounded-lg object-contain"
          src={images[item.poster]}
        />
      </DialogContent>
    </Dialog>
  );
}

// Posters or photos with a lightbox. The carousel layout takes any number of items.
export function GalleryBlock({
  anchor,
  layout = "carousel",
  tone,
  locale,
}: {
  anchor: string;
  layout?: "carousel" | "grid";
  tone?: "plain" | "muted";
  locale: Locale;
}) {
  const items = home.training.items;

  return (
    <Section
      anchor={anchor}
      title={t(home.training.heading, locale)}
      tone={tone}
    >
      {layout === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Poster item={item} key={item.title.en} locale={locale} />
          ))}
        </div>
      ) : (
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {items.map((item) => (
              <CarouselItem
                className="md:basis-1/2 lg:basis-1/3"
                key={item.title.en}
              >
                <Poster item={item} locale={locale} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      )}
    </Section>
  );
}
