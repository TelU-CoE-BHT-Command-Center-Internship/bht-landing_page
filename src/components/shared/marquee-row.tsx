"use client";

import { MARQUEE_MIN_ITEMS, MARQUEE_SPEED } from "@configs/motion";
import AutoScroll from "embla-carousel-auto-scroll";
import { Children, useMemo } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type MarqueeRowProps = {
  children: React.ReactNode;
  /** Direction the logos travel: "left" or "right". */
  direction?: "left" | "right";
  label: string;
  /** Pixels per frame, about 60 frames a second. */
  speed?: number;
  basis?: string;
};

// One row of logos that glides without stopping, left or right. A shadcn Carousel with the Embla auto-scroll plugin. The items
// are repeated until the row is long enough to loop; the repeats are hidden from screen readers. It pauses under the pointer,
// can be dragged, and stands still for visitors who ask for reduced motion.
export function MarqueeRow({
  basis = "basis-auto",
  children,
  direction = "left",
  label,
  speed = MARQUEE_SPEED.default,
}: MarqueeRowProps) {
  const items = Children.toArray(children);
  const copies = Math.max(
    1,
    Math.ceil(MARQUEE_MIN_ITEMS / Math.max(items.length, 1)),
  );
  const plugins = useMemo(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return [];
    return [
      AutoScroll({
        direction: direction === "left" ? "forward" : "backward",
        speed,
        startDelay: 0,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ];
  }, [direction, speed]);

  return (
    <Carousel
      aria-label={label}
      opts={{ align: "start", dragFree: true, loop: true }}
      plugins={plugins}
    >
      <CarouselContent>
        {Array.from({ length: copies }, (_, copy) =>
          items.map((item, index) => (
            <CarouselItem
              aria-hidden={copy > 0 ? true : undefined}
              className={cn(basis)}
              key={`${copy}-${(item as { key?: string }).key ?? index}`}
            >
              {item}
            </CarouselItem>
          )),
        )}
      </CarouselContent>
    </Carousel>
  );
}
