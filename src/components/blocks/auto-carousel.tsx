"use client";

import Autoplay from "embla-carousel-autoplay";
import { Children, useMemo } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type AutoCarouselProps = {
  children: React.ReactNode;
  /** Tailwind basis classes: how wide one item is on each screen size. */
  basis?: string;
  /** Milliseconds between automatic moves. */
  delay?: number;
  label: string;
};

// The slides are repeated until there are at least this many, so that the ring can close even when only a few items exist.
const MIN_SLIDES = 8;

// A shadcn Carousel that moves by itself, can be dragged with the mouse or a finger, and turns in an endless circle: after the
// last slide comes the first, and dragging backwards from the first reaches the last. Repeated slides are hidden from screen
// readers and the keyboard. It pauses under the pointer and while focused, and stays still for visitors who ask for reduced motion.
export function AutoCarousel({
  basis = "basis-full md:basis-1/2 lg:basis-1/3",
  children,
  delay = 4500,
  label,
}: AutoCarouselProps) {
  const items = Children.toArray(children);
  const copies = items.length > 1 ? Math.ceil(MIN_SLIDES / items.length) : 1;
  const plugins = useMemo(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return [];
    return [
      Autoplay({
        delay,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    ];
  }, [delay]);

  return (
    <Carousel
      aria-label={label}
      opts={{ align: "start", dragFree: false, loop: items.length > 1 }}
      plugins={plugins}
    >
      <CarouselContent className="cursor-grab select-none active:cursor-grabbing [&_img]:pointer-events-none">
        {Array.from({ length: copies }, (_, copy) =>
          items.map((item, index) => (
            <CarouselItem
              aria-hidden={copy > 0 ? true : undefined}
              className={cn(basis)}
              inert={copy > 0 ? true : undefined}
              key={`${copy}-${(item as { key?: string }).key ?? index}`}
            >
              {item}
            </CarouselItem>
          )),
        )}
      </CarouselContent>
      {items.length > 1 ? (
        <div className="mt-5 flex justify-center gap-3">
          <CarouselPrevious className="static inset-auto my-0 translate-y-0 text-foreground" />
          <CarouselNext className="static inset-auto my-0 translate-y-0 text-foreground" />
        </div>
      ) : null}
    </Carousel>
  );
}
