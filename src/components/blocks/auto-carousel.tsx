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

// A shadcn Carousel that moves by itself and loops, with no limit on the number of items. It pauses while the pointer or
// keyboard focus is on it, and does not move at all for visitors who ask for reduced motion.
export function AutoCarousel({
  basis = "basis-full md:basis-1/2 lg:basis-1/3",
  children,
  delay = 4500,
  label,
}: AutoCarouselProps) {
  const items = Children.toArray(children);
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
      opts={{ align: "start", loop: items.length > 1 }}
      plugins={plugins}
    >
      <CarouselContent>
        {items.map((item, index) => (
          <CarouselItem
            className={cn(basis)}
            key={(item as { key?: string }).key ?? index}
          >
            {item}
          </CarouselItem>
        ))}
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
