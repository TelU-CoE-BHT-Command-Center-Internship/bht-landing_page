import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { RotatingText } from "@/components/shared/rotating-text";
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
import { home, t, ui } from "@/lib/content";
import { titleCase } from "@/lib/text";

type HeroData = typeof home.hero;

// Fills the screen below the header. Word order follows the old site; the name reads as a title, no capitals.
function Slide({ hero, locale }: { hero: HeroData; locale: Locale }) {
  return (
    <div className="relative isolate flex min-h-svh items-center pt-16 overflow-hidden text-white">
      <Image
        alt=""
        className="hero-drift -z-20 object-cover"
        fill
        priority
        sizes="100vw"
        src={images[hero.image]}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/55 to-primary/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-primary/70 to-transparent" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-24 sm:px-6">
        <p className="animate-in fade-in slide-in-from-bottom-3 flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-white/85 duration-700 sm:text-base">
          <span aria-hidden="true" className="h-px w-10 bg-highlight" />
          {titleCase(t(hero.institution, locale))}
        </p>
        <div className="animate-in fade-in slide-in-from-bottom-4 flex flex-col gap-2 delay-150 duration-700">
          <p className="text-xl font-medium text-white/90 sm:text-2xl">
            {t(hero.eyebrow, locale)}
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {titleCase(t(hero.title, locale))}
          </h1>
        </div>
        <div className="animate-in fade-in delay-300 duration-700">
          <RotatingText
            phrases={hero.rotating.map((phrase) => t(phrase, locale))}
          />
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-2 delay-500 duration-700">
          <Button
            className="focus-visible:border-white focus-visible:ring-white/80"
            nativeButton={false}
            render={<a href={hero.cta.href} />}
            size="lg"
            variant="highlight"
          >
            {t(hero.cta.label, locale)}
            <ArrowDown data-icon="inline-end" />
          </Button>
        </div>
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
  // Only a hero that opens the page reaches up behind the header; moved lower in the layout it must not cover the block above
  if (slides.length === 1) {
    return (
      <section className="first:-mt-16" id={anchor}>
        <Slide hero={slides[0]} locale={locale} />
      </section>
    );
  }

  return (
    <section className="first:-mt-16" id={anchor}>
      <Carousel
        carouselLabel={t(ui.carouselLabel, locale)}
        opts={{ loop: true }}
      >
        <CarouselContent className="ml-0">
          {slides.map((hero) => (
            <CarouselItem
              className="pl-0"
              key={hero.title.en}
              slideLabel={t(ui.slideLabel, locale)}
            >
              <Slide hero={hero} locale={locale} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          className="left-4"
          label={t(ui.carouselPrevious, locale)}
        />
        <CarouselNext className="right-4" label={t(ui.carouselNext, locale)} />
      </Carousel>
    </section>
  );
}
