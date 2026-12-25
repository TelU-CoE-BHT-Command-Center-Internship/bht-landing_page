import Image, { type StaticImageData } from "next/image";
import { AutoCarousel } from "@/components/shared/auto-carousel";
import { Section } from "@/components/shared/section";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      <DialogContent
        className="sm:max-w-3xl"
        closeLabel={t(ui.posterClose, locale)}
      >
        <DialogTitle className="pr-8">{title}</DialogTitle>
        <Image
          alt={title}
          className="mx-auto h-auto max-h-[75vh] w-auto rounded-lg object-contain"
          sizes="(min-width: 768px) 768px, 95vw"
          src={images[item.poster]}
        />
      </DialogContent>
    </Dialog>
  );
}

// Posters or photos with a lightbox. The carousel layout takes any number of items.
export function GalleryBlock({
  anchor,
  backdrop,
  layout = "carousel",
  tone,
  locale,
}: {
  anchor: string;
  backdrop?: StaticImageData;
  layout?: "carousel" | "grid";
  tone?: "plain" | "muted" | "dark";
  locale: Locale;
}) {
  const items = home.training.items;

  return (
    <Section
      anchor={anchor}
      backdrop={backdrop}
      title={t(home.training.heading, locale)}
      tone={tone}
    >
      {layout === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Poster
              item={item}
              key={`${item.title.en}-${item.title.id}-${item.poster}`}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <AutoCarousel
          basis="basis-[calc(100%-32px)] md:basis-[calc(50%-16px)] xl:basis-[calc(40%-12.8px)]"
          carouselLabel={t(ui.carouselLabel, locale)}
          label={t(home.training.heading, locale)}
          nextLabel={t(ui.carouselNext, locale)}
          prevLabel={t(ui.carouselPrevious, locale)}
          slideLabel={t(ui.slideLabel, locale)}
        >
          {items.map((item) => (
            <Poster
              item={item}
              key={`${item.title.en}-${item.title.id}-${item.poster}`}
              locale={locale}
            />
          ))}
        </AutoCarousel>
      )}
    </Section>
  );
}
