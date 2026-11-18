import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Locale } from "@/i18n/locales";
import { images } from "@/lib/assets";
import { home, t } from "@/lib/content";

type HeroData = typeof home.hero;

function Slide({ hero, locale }: { hero: HeroData; locale: Locale }) {
  return (
    <div className="relative isolate flex min-h-[34rem] items-center overflow-hidden text-white">
      <Image
        alt=""
        className="-z-10 object-cover"
        fill
        priority
        sizes="100vw"
        src={images[hero.image]}
      />
      <div className="absolute inset-0 -z-10 bg-primary/75" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-4 py-20 sm:px-6">
        <p className="text-lg font-medium tracking-wide">
          {t(hero.eyebrow, locale)}
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          {t(hero.title, locale)}
        </h1>
        <p className="text-xl font-semibold tracking-wide">
          {t(hero.institution, locale)}
        </p>
        <div className="flex flex-wrap gap-2">
          {hero.rotating.map((phrase) => (
            <Badge key={phrase.en} variant="secondary">
              {t(phrase, locale)}
            </Badge>
          ))}
        </div>
        <Button
          nativeButton={false}
          render={<a href={hero.cta.href} />}
          size="lg"
          variant="secondary"
        >
          {t(hero.cta.label, locale)}
        </Button>
      </div>
    </div>
  );
}

// One slide is a plain hero. More than one becomes a carousel with no upper limit on the number of slides.
export function HeroBlock({
  anchor,
  locale,
  slides = [home.hero],
}: {
  anchor: string;
  locale: Locale;
  slides?: HeroData[];
}) {
  if (slides.length === 1) {
    return (
      <section id={anchor}>
        <Slide hero={slides[0]} locale={locale} />
      </section>
    );
  }

  return (
    <section id={anchor}>
      <Carousel opts={{ loop: true }}>
        <CarouselContent className="ml-0">
          {slides.map((hero, index) => (
            <CarouselItem className="pl-0" key={`${hero.title.en}-${index}`}>
              <Slide hero={hero} locale={locale} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </section>
  );
}
