"use client";

import {
  CAROUSEL_DELAY_MS,
  CAROUSEL_EDGE_OFFSET_PX,
  CAROUSEL_MIN_SLIDES,
} from "@configs/motion";
import { cn } from "cn";
import Autoplay from "embla-carousel-autoplay";
import { Children, useMemo } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { removeFromTabOrder } from "@/lib/focus";

type AutoCarouselProps = {
  children: React.ReactNode;
  /** Tailwind basis classes: how wide one item is on each screen size. */
  basis?: string;
  /** Milliseconds between automatic moves. */
  delay?: number;
  label: string;
  carouselLabel: string;
  slideLabel: string;
  prevLabel?: string;
  nextLabel?: string;
};

// The viewport reaches past the text column by the edge offset, so cards fade out in the margin, not at a hard edge.
const edgeOffset = () => CAROUSEL_EDGE_OFFSET_PX;

// A shadcn Carousel that moves by itself, can be dragged and loops endlessly. Repeated slides are hidden from screen readers.
// It pauses on hover and focus, and stays still under reduced motion.
export function AutoCarousel({
  basis = "basis-[calc(100%-32px)] md:basis-[calc(50%-16px)] lg:basis-[calc(33.333%-10.67px)]",
  children,
  delay = CAROUSEL_DELAY_MS.default,
  label,
  carouselLabel,
  slideLabel,
  prevLabel,
  nextLabel,
}: AutoCarouselProps) {
  const items = Children.toArray(children);
  const copies =
    items.length > 1 ? Math.ceil(CAROUSEL_MIN_SLIDES / items.length) : 1;
  const copyTags: string[] = [];
  for (let c = 0; c < copies; c += 1) {
    copyTags.push(c === 0 ? "primary" : `repeat-${c}`);
  }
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
      carouselLabel={carouselLabel}
      opts={{
        align: edgeOffset,
        // Without this, a row that does not loop starts at the viewport edge instead of the text column.
        containScroll: false,
        dragFree: false,
        loop: items.length > 1,
      }}
      plugins={plugins}
    >
      <CarouselContent
        className="cursor-grab select-none active:cursor-grabbing [&_img]:pointer-events-none"
        viewportClassName="-mx-4 -my-px py-px [mask-image:linear-gradient(to_right,transparent,#000_16px,#000_calc(100%-32px),transparent)]"
      >
        {copyTags.map((copyTag) =>
          items.map((item) => {
            const itemKey =
              typeof item === "object" &&
              item !== null &&
              "key" in item &&
              item.key != null
                ? String(item.key)
                : "slide";
            return (
              <CarouselItem
                aria-hidden={copyTag !== "primary" ? true : undefined}
                className={cn(basis)}
                key={`${copyTag}-${itemKey}`}
                ref={copyTag !== "primary" ? removeFromTabOrder : undefined}
                slideLabel={slideLabel}
              >
                {item}
              </CarouselItem>
            );
          }),
        )}
      </CarouselContent>
      {items.length > 1 ? (
        <div className="mt-5 flex justify-center gap-3">
          <CarouselPrevious
            className="static inset-auto my-0 translate-y-0 text-foreground"
            label={prevLabel}
          />
          <CarouselNext
            className="static inset-auto my-0 translate-y-0 text-foreground"
            label={nextLabel}
          />
        </div>
      ) : null}
    </Carousel>
  );
}
