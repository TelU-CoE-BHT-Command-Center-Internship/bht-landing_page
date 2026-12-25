"use client";

import { MARQUEE_MIN_ITEMS, MARQUEE_SPEED } from "@configs/motion";
import { cn } from "cn";
import AutoScroll from "embla-carousel-auto-scroll";
import { Children, useMemo } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { removeFromTabOrder } from "@/lib/focus";

type MarqueeRowProps = {
  children: React.ReactNode;
  /** Direction the logos travel: "left" or "right". */
  direction?: "left" | "right";
  label: string;
  carouselLabel: string;
  slideLabel: string;
  /** Pixels per frame, about 60 frames a second. */
  speed?: number;
  basis?: string;
};

// A row of logos gliding left or right: a shadcn Carousel with the Embla auto-scroll plugin. Items repeat until the row can loop
// (repeats hidden from screen readers). It pauses on hover, can be dragged and stays still under reduced motion.
export function MarqueeRow({
  basis = "basis-auto",
  children,
  direction = "left",
  label,
  carouselLabel,
  slideLabel,
  speed = MARQUEE_SPEED.default,
}: MarqueeRowProps) {
  const items = Children.toArray(children);
  const copies = Math.max(
    1,
    Math.ceil(MARQUEE_MIN_ITEMS / Math.max(items.length, 1)),
  );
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
      carouselLabel={carouselLabel}
      opts={{ align: "start", dragFree: true, loop: true }}
      plugins={plugins}
    >
      <CarouselContent>
        {copyTags.map((copyTag) =>
          items.map((item) => {
            const itemKey =
              typeof item === "object" &&
              item !== null &&
              "key" in item &&
              item.key != null
                ? String(item.key)
                : "item";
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
    </Carousel>
  );
}
